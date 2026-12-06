// 1) Recomendación social colaborativa (películas calificadas con 4 o más por amigos que sigo y aún no he visto)
PROFILE
MATCH (u:User {id: "USR-01"})-[:FOLLOWS]->(amigo:User)-[r:RATED]->(m:Movie)
WHERE r.score >= 4 AND NOT (u)-[:WATCHED]->(m)
RETURN
  m.id AS movie_id,
  m.titulo AS titulo,
  avg(r.score) AS calificacion_amigos,
  collect(amigo.nombre) AS recomendado_por
ORDER BY calificacion_amigos DESC, titulo ASC;

// 2) Cálculo de camino mínimo con shortestPath() entre dos usuarios o entre un usuario y una película. Incluir captura de PROFILE
PROFILE
MATCH
  (origen:User {id: "USR-01"}),
  (destino:User {id: "USR-06"}),
  camino = SHORTESTPATH ((origen)-[:FOLLOWS*..6]->(destino))
RETURN
  camino,
  length(camino) AS saltos,
  [n IN nodes(camino) | n.nombre] AS ruta_usuarios;