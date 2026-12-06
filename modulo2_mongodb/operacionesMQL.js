db = db.getSiblingDB("cineverse_db");

// Consulta con $elemMatch sobre arreglos internos
print(
  "=== 1. Películas con pista de audio es-MX en Dolby Atmos ($elemMatch) ===",
);
const peliculasAtmosMX = db.media_catalog
  .find(
    {
      "especificaciones_tecnicas.pistas_audio": {
        $elemMatch: { idioma: "es-MX", formato: "Dolby Atmos" },
      },
    },
    {
      titulo: 1,
      "especificaciones_tecnicas.resolucion": 1,
      "especificaciones_tecnicas.pistas_audio": 1,
    },
  )
  .toArray();
printjson(peliculasAtmosMX);

// Actualización controlada con $push, $each y $slice para mantener las últimas 5 búsquedas del usuario
print("\n=== 2. Últimas 5 búsquedas de USR-01 ($push, $each y $slice) ===");
print("Antes:");
printjson(
  db.users.findOne({ _id: "USR-01" }, { nombre: 1, ultimas_busquedas: 1 }),
);

db.users.updateOne(
  { _id: "USR-01" },
  {
    $push: {
      ultimas_busquedas: {
        $each: ["Blade Runner 2049", "Parásitos", "Dolby Atmos"],
        $slice: -5,
      },
    },
  },
);

print("Después (máximo 5 elementos):");
printjson(
  db.users.findOne({ _id: "USR-01" }, { nombre: 1, ultimas_busquedas: 1 }),
);
