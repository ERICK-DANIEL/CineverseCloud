db = db.getSiblingDB("cineverse_db");

//  1) Top 5 de contenidos por minutos totales reproducidos uniendo ($lookup) sesiones y catálogo
print("=== 1. Top 5 contenidos por minutos totales reproducidos ($lookup) ===");
const top5Contenidos = db.playback_sessions
  .aggregate([
    {
      $group: {
        _id: "$movie_id",
        minutos_totales: { $sum: "$minutos_reproducidos" },
        total_sesiones: { $sum: 1 },
      },
    },
    { $sort: { minutos_totales: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: "media_catalog",
        localField: "_id",
        foreignField: "_id",
        as: "pelicula",
      },
    },
    { $unwind: "$pelicula" },
    {
      $project: {
        _id: 0,
        movie_id: "$_id",
        titulo: "$pelicula.titulo",
        minutos_totales: 1,
        total_sesiones: 1,
      },
    },
  ])
  .toArray();
printjson(top5Contenidos);

// 2) Conteo y calificación promedio por género desarmando arreglos con $unwind
print("\n=== 2. Conteo y calificación promedio por género ($unwind) ===");
const statsPorGenero = db.media_catalog
  .aggregate([
    { $unwind: "$generos" },
    {
      $group: {
        _id: "$generos",
        total_peliculas: { $sum: 1 },
        calificacion_promedio: { $avg: "$calificacion_critica" },
      },
    },
    {
      $project: {
        _id: 0,
        genero: "$_id",
        total_peliculas: 1,
        calificacion_promedio: { $round: ["$calificacion_promedio", 2] },
      },
    },
    { $sort: { calificacion_promedio: -1, total_peliculas: -1 } },
  ])
  .toArray();
printjson(statsPorGenero);
