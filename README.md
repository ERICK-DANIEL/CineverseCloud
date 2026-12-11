# CineVerse Cloud

Prototipo de plataforma de streaming multimedia basado en **Persistencia Políglota NoSQL** (XML/XQuery, MongoDB y Neo4j).

## Estructura del repositorio

```text
CineverseCloud/
├── syndication_feed.xml
├── modulo1_xml/
│   ├── Consulta1.xpath
│   ├── Consulta2.xpath
│   └── transformacion.xq
├── modulo2_mongodb/
│   ├── esquemaBSON.js
│   ├── operacionesMQL.js
│   ├── agregaciones.js
│   ├── indexacion.js
│   └── justificacion.md
├── modulo3_neo4j/
│   ├── cargaGrafo.cypher
│   └── consultasCypher.cypher
├── modulo4_distribucion/
│   └── analisisTecnico.md
├── modulo5_integracion/
│   ├── integracion.py
│   └── requirements.txt
└── evidencias/
    ├── mongo_explain_executionStats.txt
    ├── modulo5_integracion_output.txt
    ├── ss-20261205-202326.png
    └── ss-20261205-202354.png
```

## Requisitos (Arch Linux + fish)

Instalar herramientas base:

```fish
sudo pacman -S basex libxml2 python docker
```

Instalar `mongosh` (desde AUR, por ejemplo con `yay`):

```fish
yay -S mongosh-bin
```

Activar el entorno virtual de Python (si se usa):

```fish
source .venv/bin/activate.fish
```

---

## Módulo 1: XML, XPath y XQuery

Ejecutar desde la raíz del proyecto:

```fish
# Consulta XPath 1: títulos en 4K-HDR con audio es-MX
basex -i syndication_feed.xml modulo1_xml/Consulta1.xpath

# Consulta XPath 2: directores con premio en películas Sci-Fi
basex -i syndication_feed.xml modulo1_xml/Consulta2.xpath

# Transformación XQuery FLWOR (calificación > 7.5, orden descendente por año)
basex -i syndication_feed.xml modulo1_xml/transformacion.xq
```

---

## Módulo 2: MongoDB (`cineverse_db`)

### Opción A: MongoDB local con Docker

```fish
sudo systemctl start docker
docker run -d --name cineverse-mongo -p 27017:27017 mongo:latest
```

Ejecutar los scripts en orden:

```fish
mongosh modulo2_mongodb/esquemaBSON.js
mongosh modulo2_mongodb/operacionesMQL.js
mongosh modulo2_mongodb/agregaciones.js
mongosh modulo2_mongodb/indexacion.js
```

### Opción B: MongoDB Atlas

```fish
set -x MONGO_URI "mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/"

mongosh $MONGO_URI modulo2_mongodb/esquemaBSON.js
mongosh $MONGO_URI modulo2_mongodb/operacionesMQL.js
mongosh $MONGO_URI modulo2_mongodb/agregaciones.js
mongosh $MONGO_URI modulo2_mongodb/indexacion.js
```

La justificación del diseño embebido vs. referenciado está en `modulo2_mongodb/justificacion.md`.

---

## Módulo 3: Neo4j (`cineverse_graph`)

### Levantar Neo4j local con Docker (o usar Neo4j AuraDB)

```fish
docker run -d --name cineverse-neo4j \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/cineverse123 \
  neo4j:latest
```

1. Abrir Neo4j Browser en `http://localhost:7474` (o la consola de AuraDB).
2. Ejecutar primero las restricciones `CREATE CONSTRAINT` y luego el bloque `MERGE` de `modulo3_neo4j/cargaGrafo.cypher`.
3. Ejecutar las 2 consultas con `PROFILE` de `modulo3_neo4j/consultasCypher.cypher` y guardar la captura del plan de ejecución.

---

## Módulo 4: Distribución, Escalabilidad y Teorema CAP

Análisis técnico escrito en `modulo4_distribucion/analisisTecnico.md` (comparativa de Shard Key, diagrama y funcionamiento de Replica Set de 3 nodos y Matriz CAP).

---

## Módulo 5: Integración Funcional End-to-End

Script en Python (`modulo5_integracion/integracion.py`) que lee una película desde `syndication_feed.xml`, la inserta/actualiza en MongoDB (`cineverse_db.media_catalog`), sincroniza su nodo y relaciones en Neo4j (`cineverse_graph`) y ejecuta la consulta de recomendación social en consola.

### Instalar dependencias (dentro de `.venv`)

```fish
pip install -r modulo5_integracion/requirements.txt
```

### Ejecutar integración local (Docker)

Por defecto se conecta a `mongodb://localhost:27017/` y `bolt://localhost:7687` (`neo4j` / `cineverse123`):

```fish
python modulo5_integracion/integracion.py --movie-id MOV-107 --user-id USR-01
```

### Variables de entorno opcionales (Atlas / AuraDB)

```fish
set -x MONGO_URI "mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/"
set -x NEO4J_URI "neo4j+s://<instancia>.databases.neo4j.io"
set -x NEO4J_USER "neo4j"
set -x NEO4J_PASSWORD "<password>"

python modulo5_integracion/integracion.py --movie-id MOV-107 --user-id USR-01
```

---

## Evidencias de Ejecución

- `evidencias/mongo_explain_executionStats.txt`: salida de `explain('executionStats')` mostrando la transición de `COLLSCAN` a `IXSCAN` (`idx_country_user`).
- `evidencias/ss-20261205-202326.png` y `evidencias/ss-20261205-202354.png`: capturas del plan `PROFILE` en Neo4j para recomendación social y `shortestPath()`.
- `evidencias/modulo5_integracion_output.txt`: salida de consola de la ejecución End-to-End del Módulo 5.
