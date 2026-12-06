// Módulo 2 - Operaciones CRUD Avanzadas (MQL)
// Ejecución: mongosh modulo2_mongodb/02_crud_avanzado.js

db = db.getSiblingDB("cineverse_db");

// 1. Consulta con $elemMatch sobre arreglos internos
// Busca películas que tengan UNA MISMA pista de audio en "es-MX" con formato "Dolby Atmos"
print("=== 1. Películas con pista de audio es-MX en Dolby Atmos ($elemMatch) ===");
const peliculasAtmosMX = db.media_catalog.find(
  {
    "especificaciones_tecnicas.pistas_audio": {
      $elemMatch: { idioma: "es-MX", formato: "Dolby Atmos" }
    }
  },
  {
    titulo: 1,
    "especificaciones_tecnicas.resolucion": 1,
    "especificaciones_tecnicas.pistas_audio": 1
  }
).toArray();
printjson(peliculasAtmosMX);

// 2. Actualización controlada con $push, $each y $slice
// Agrega nuevas búsquedas al usuario USR-01 conservando únicamente las últimas 5
print("\n=== 2. Últimas 5 búsquedas de USR-01 ($push, $each y $slice) ===");
print("Antes:");
printjson(db.users.findOne({ _id: "USR-01" }, { nombre: 1, ultimas_busquedas: 1 }));

db.users.updateOne(
  { _id: "USR-01" },
  {
    $push: {
      ultimas_busquedas: {
        $each: ["Blade Runner 2049", "Parásitos", "Dolby Atmos"],
        $slice: -5
      }
    }
  }
);

print("Después (máximo 5 elementos):");
printjson(db.users.findOne({ _id: "USR-01" }, { nombre: 1, ultimas_busquedas: 1 }));
