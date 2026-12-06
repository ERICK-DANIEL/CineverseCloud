// 1) Recomendación social colaborativa con PROFILE
// Películas calificadas con 4 o más por amigos que sigue USR-01 y que aún no ha visto
PROFILE
MATCH (u:User {id: "USR-01"})-[:FOLLOWS]->(amigo:User)-[r:RATED]->(m:Movie)
WHERE r.score >= 4
  AND NOT (u)-[:WATCHED]->(m)
RETURN m.id AS movie_id,
       m.titulo AS titulo,
       avg(r.score) AS calificacion_amigos,
       collect(amigo.nombre) AS recomendado_por
ORDER BY calificacion_amigos DESC, titulo ASC;

// 2) Camino mínimo con shortestPath() y PROFILE
// Ruta social más corta entre dos usuarios (USR-01 -> USR-06)
PROFILE
MATCH (origen:User {id: "USR-01"}), (destino:User {id: "USR-06"}),
      camino = shortestPath((origen)-[:FOLLOWS*..6]->(destino))
RETURN camino,
       length(camino) AS saltos,
       [n IN nodes(camino) | n.nombre] AS ruta_usuarios;
