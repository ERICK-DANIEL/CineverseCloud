"""Módulo 5: Script integrador End-to-End de CineVerse Cloud.

Lee una película desde `syndication_feed.xml`, la inserta/actualiza en MongoDB
(`cineverse_db.media_catalog`), sincroniza su nodo y relaciones en Neo4j
(`cineverse_graph`) y ejecuta en consola la consulta de recomendación social.
"""

from __future__ import annotations

import argparse
import os
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

from neo4j import GraphDatabase
from pymongo import MongoClient

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_XML_PATH = ROOT_DIR / "syndication_feed.xml"

RECOMMENDATION_QUERY = """
MATCH (u:User {id: $user_id})-[:FOLLOWS]->(amigo:User)-[r:RATED]->(m:Movie)
WHERE r.score >= 4 AND NOT (u)-[:WATCHED]->(m)
RETURN
  m.id AS movie_id,
  m.titulo AS titulo,
  avg(r.score) AS calificacion_amigos,
  collect(amigo.nombre) AS recomendado_por
ORDER BY calificacion_amigos DESC, titulo ASC
"""

MERGE_MOVIE_QUERY = """
MERGE (m:Movie {id: $id})
SET m.titulo = $titulo, m.anio_estreno = $anio_estreno
MERGE (d:Person {id: $director_id})
SET d.nombre = $director_nombre
MERGE (d)-[:DIRECTED]->(m)
WITH m
UNWIND $generos AS genero_nombre
MERGE (g:Genre {nombre: genero_nombre})
MERGE (m)-[:IN_GENRE]->(g)
RETURN m.id AS movie_id, m.titulo AS titulo, collect(DISTINCT g.nombre) AS generos
"""


def parse_movie_from_xml(xml_path: Path, movie_id: str) -> dict[str, Any]:
    """Extrae y normaliza los metadatos de una película desde el XML."""
    tree = ET.parse(xml_path)
    root = tree.getroot()
    movie_el = root.find(f"./pelicula[@id='{movie_id}']")
    if movie_el is None:
        available = [p.attrib.get("id", "?") for p in root.findall("./pelicula")]
        raise ValueError(
            f"No se encontró la película '{movie_id}' en {xml_path.name}. "
            f"IDs disponibles: {', '.join(available)}"
        )

    director_el = movie_el.find("director")
    if director_el is None:
        raise ValueError(f"La película '{movie_id}' no contiene nodo <director>.")

    director: dict[str, str] = {
        "id": director_el.attrib["id"],
        "nombre": (director_el.text or "").strip(),
    }
    if "premio" in director_el.attrib:
        director["premio"] = director_el.attrib["premio"]

    reparto = [
        {
            "id": actor.attrib["id"],
            "nombre": (actor.text or "").strip(),
            "personaje": actor.attrib.get("personaje", ""),
        }
        for actor in movie_el.findall("./reparto/actor")
    ]

    specs_el = movie_el.find("especificaciones_tecnicas")
    pistas_audio = [
        {
            "idioma": pista.attrib["idioma"],
            "formato": pista.attrib["formato"],
        }
        for pista in (
            specs_el.findall("./pistas_audio/pista") if specs_el is not None else []
        )
    ]
    subtitulos = [
        sub.attrib["idioma"]
        for sub in (
            specs_el.findall("./subtitulos/subtitulo") if specs_el is not None else []
        )
    ]

    return {
        "_id": movie_el.attrib["id"],
        "titulo": movie_el.findtext("titulo", default="").strip(),
        "anio_estreno": int(movie_el.findtext("anio_estreno", default="0")),
        "duracion_minutos": int(movie_el.findtext("duracion_minutos", default="0")),
        "calificacion_critica": float(
            movie_el.findtext("calificacion_critica", default="0")
        ),
        "distribuidora": movie_el.attrib.get("distribuidora", ""),
        "generos": [
            (g.text or "").strip() for g in movie_el.findall("./generos/genero")
        ],
        "director": director,
        "reparto": reparto,
        "especificaciones_tecnicas": {
            "resolucion": (
                specs_el.findtext("resolucion", default="").strip()
                if specs_el is not None
                else ""
            ),
            "codec_video": (
                specs_el.findtext("codec_video", default="").strip()
                if specs_el is not None
                else ""
            ),
            "pistas_audio": pistas_audio,
            "subtitulos": subtitulos,
        },
    }


def upsert_movie_mongodb(movie_doc: dict[str, Any], mongo_uri: str) -> tuple[bool, int]:
    """Inserta o actualiza la película en cineverse_db.media_catalog."""
    with MongoClient(mongo_uri, serverSelectionTimeoutMS=5000) as client:
        collection = client["cineverse_db"]["media_catalog"]
        result = collection.replace_one(
            {"_id": movie_doc["_id"]}, movie_doc, upsert=True
        )
        total_docs = collection.count_documents({})
        inserted = result.upserted_id is not None
        return inserted, total_docs


def sync_and_query_neo4j(
    movie_doc: dict[str, Any],
    user_id: str,
    neo4j_uri: str,
    neo4j_user: str,
    neo4j_password: str,
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    """Sincroniza la película en Neo4j y ejecuta la recomendación social."""
    with GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password)) as driver:
        driver.verify_connectivity()
        with driver.session() as session:
            merged = session.run(
                MERGE_MOVIE_QUERY,
                id=movie_doc["_id"],
                titulo=movie_doc["titulo"],
                anio_estreno=movie_doc["anio_estreno"],
                director_id=movie_doc["director"]["id"],
                director_nombre=movie_doc["director"]["nombre"],
                generos=movie_doc["generos"],
            ).single()

            recs = session.run(RECOMMENDATION_QUERY, user_id=user_id).data()
            return (dict(merged) if merged else {}), recs


def build_arg_parser() -> argparse.ArgumentParser:
    """Construye el parser de argumentos CLI."""
    parser = argparse.ArgumentParser(
        description="Integración End-to-End CineVerse Cloud (XML -> MongoDB -> Neo4j)."
    )
    parser.add_argument(
        "--xml",
        type=Path,
        default=DEFAULT_XML_PATH,
        help="Ruta al archivo syndication_feed.xml.",
    )
    parser.add_argument(
        "--movie-id",
        default="MOV-107",
        help="ID de la película en el XML a ingestar (por defecto: MOV-107).",
    )
    parser.add_argument(
        "--user-id",
        default="USR-01",
        help="ID de usuario en Neo4j para recomendación social (por defecto: USR-01).",
    )
    return parser


def main() -> int:
    """Ejecuta el flujo completo XML -> MongoDB -> Neo4j -> Recomendación."""
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    args = build_arg_parser().parse_args()
    mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
    neo4j_uri = os.getenv("NEO4J_URI", "bolt://localhost:7687")
    neo4j_user = os.getenv("NEO4J_USER", "neo4j")
    neo4j_password = os.getenv("NEO4J_PASSWORD", "cineverse123")

    print("=== 1. Lectura de catálogo XML ===")
    movie_doc = parse_movie_from_xml(args.xml, args.movie_id)
    print(
        f"Película leída: [{movie_doc['_id']}] {movie_doc['titulo']} "
        f"({movie_doc['anio_estreno']}) - Géneros: {', '.join(movie_doc['generos'])}"
    )

    print("\n=== 2. Ingesta en MongoDB (cineverse_db.media_catalog) ===")
    inserted, total_docs = upsert_movie_mongodb(movie_doc, mongo_uri)
    accion = "Insertada" if inserted else "Actualizada (upsert)"
    print(
        f"{accion} película {movie_doc['_id']} en MongoDB. "
        f"Total en media_catalog: {total_docs}"
    )

    print("\n=== 3. Sincronización en Neo4j (cineverse_graph) ===")
    merged_node, recommendations = sync_and_query_neo4j(
        movie_doc, args.user_id, neo4j_uri, neo4j_user, neo4j_password
    )
    print(
        f"Nodo sincronizado en Neo4j: (:Movie {{id: '{merged_node.get('movie_id')}', "
        f"titulo: '{merged_node.get('titulo')}'}}) con relaciones [:DIRECTED] e [:IN_GENRE]."
    )

    print(f"\n=== 4. Recomendación social colaborativa para {args.user_id} ===")
    if not recommendations:
        print("No se encontraron recomendaciones nuevas para este usuario.")
    else:
        for idx, rec in enumerate(recommendations, start=1):
            amigos = ", ".join(rec["recomendado_por"])
            print(
                f"  {idx}. [{rec['movie_id']}] {rec['titulo']} | "
                f"Promedio amigos: {rec['calificacion_amigos']:.2f} | "
                f"Recomendado por: {amigos}"
            )

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
