// Restricciones de unicidad (DDL)
CREATE CONSTRAINT user_id_unique IF NOT EXISTS
FOR (u:User) REQUIRE u.id IS UNIQUE;

CREATE CONSTRAINT movie_id_unique IF NOT EXISTS
FOR (m:Movie) REQUIRE m.id IS UNIQUE;

CREATE CONSTRAINT person_id_unique IF NOT EXISTS
FOR (p:Person) REQUIRE p.id IS UNIQUE;

CREATE CONSTRAINT genre_nombre_unique IF NOT EXISTS
FOR (g:Genre) REQUIRE g.nombre IS UNIQUE;

// Carga reproducible de nodos y relaciones (DML con MERGE)
// Usuarios (6)
MERGE (u1:User {id: "USR-01"}) SET u1.nombre = "Ana López", u1.country = "MX"
MERGE (u2:User {id: "USR-02"}) SET u2.nombre = "Carlos Méndez", u2.country = "MX"
MERGE (u3:User {id: "USR-03"}) SET u3.nombre = "Sofía Ramírez", u3.country = "CO"
MERGE (u4:User {id: "USR-04"}) SET u4.nombre = "Diego Torres", u4.country = "AR"
MERGE (u5:User {id: "USR-05"}) SET u5.nombre = "Lucía Fernández", u5.country = "ES"
MERGE (u6:User {id: "USR-06"}) SET u6.nombre = "Mateo Silva", u6.country = "CL"

// Películas (6)
MERGE (m1:Movie {id: "MOV-101"}) SET m1.titulo = "Duna: Parte Dos", m1.anio_estreno = 2024
MERGE (m2:Movie {id: "MOV-102"}) SET m2.titulo = "Interestelar", m2.anio_estreno = 2014
MERGE (m3:Movie {id: "MOV-103"}) SET m3.titulo = "Ex Machina", m3.anio_estreno = 2015
MERGE (m4:Movie {id: "MOV-104"}) SET m4.titulo = "Parásitos", m4.anio_estreno = 2019
MERGE (m5:Movie {id: "MOV-105"}) SET m5.titulo = "Spider-Man: A través del Spider-Verso", m5.anio_estreno = 2023
MERGE (m6:Movie {id: "MOV-106"}) SET m6.titulo = "Jurassic World: Dominio", m6.anio_estreno = 2022

// Directores (Person)
MERGE (p1:Person {id: "PER-001"}) SET p1.nombre = "Denis Villeneuve"
MERGE (p2:Person {id: "PER-002"}) SET p2.nombre = "Christopher Nolan"
MERGE (p3:Person {id: "PER-003"}) SET p3.nombre = "Alex Garland"
MERGE (p4:Person {id: "PER-004"}) SET p4.nombre = "Bong Joon-ho"
MERGE (p5:Person {id: "PER-005"}) SET p5.nombre = "Joaquim Dos Santos"
MERGE (p6:Person {id: "PER-006"}) SET p6.nombre = "Colin Trevorrow"

// Géneros (Genre)
MERGE (g1:Genre {nombre: "Sci-Fi"})
MERGE (g2:Genre {nombre: "Aventura"})
MERGE (g3:Genre {nombre: "Drama"})
MERGE (g4:Genre {nombre: "Suspenso"})
MERGE (g5:Genre {nombre: "Comedia"})
MERGE (g6:Genre {nombre: "Animación"})
MERGE (g7:Genre {nombre: "Acción"})

// Relaciones DIRECTED
MERGE (p1)-[:DIRECTED]->(m1)
MERGE (p2)-[:DIRECTED]->(m2)
MERGE (p3)-[:DIRECTED]->(m3)
MERGE (p4)-[:DIRECTED]->(m4)
MERGE (p5)-[:DIRECTED]->(m5)
MERGE (p6)-[:DIRECTED]->(m6)

// Relaciones IN_GENRE
MERGE (m1)-[:IN_GENRE]->(g1)
MERGE (m1)-[:IN_GENRE]->(g2)
MERGE (m1)-[:IN_GENRE]->(g3)
MERGE (m2)-[:IN_GENRE]->(g1)
MERGE (m2)-[:IN_GENRE]->(g3)
MERGE (m3)-[:IN_GENRE]->(g1)
MERGE (m3)-[:IN_GENRE]->(g4)
MERGE (m4)-[:IN_GENRE]->(g4)
MERGE (m4)-[:IN_GENRE]->(g3)
MERGE (m4)-[:IN_GENRE]->(g5)
MERGE (m5)-[:IN_GENRE]->(g6)
MERGE (m5)-[:IN_GENRE]->(g1)
MERGE (m5)-[:IN_GENRE]->(g7)
MERGE (m6)-[:IN_GENRE]->(g1)
MERGE (m6)-[:IN_GENRE]->(g7)

// Relaciones FOLLOWS (red social)
MERGE (u1)-[:FOLLOWS {desde: date("2026-01-10")}]->(u2)
MERGE (u1)-[:FOLLOWS {desde: date("2026-02-14")}]->(u3)
MERGE (u2)-[:FOLLOWS {desde: date("2026-03-05")}]->(u4)
MERGE (u3)-[:FOLLOWS {desde: date("2026-03-20")}]->(u4)
MERGE (u3)-[:FOLLOWS {desde: date("2026-04-01")}]->(u5)
MERGE (u4)-[:FOLLOWS {desde: date("2026-05-12")}]->(u6)
MERGE (u5)-[:FOLLOWS {desde: date("2026-06-08")}]->(u6)

// Relaciones WATCHED y RATED {score}
MERGE (u1)-[:WATCHED {fecha: date("2026-11-01")}]->(m1)
MERGE (u1)-[:RATED {score: 5}]->(m1)
MERGE (u1)-[:WATCHED {fecha: date("2026-11-04")}]->(m2)
MERGE (u1)-[:RATED {score: 5}]->(m2)

MERGE (u2)-[:WATCHED {fecha: date("2026-11-02")}]->(m1)
MERGE (u2)-[:RATED {score: 5}]->(m1)
MERGE (u2)-[:WATCHED {fecha: date("2026-11-05")}]->(m5)
MERGE (u2)-[:RATED {score: 5}]->(m5)
MERGE (u2)-[:WATCHED {fecha: date("2026-11-06")}]->(m6)
MERGE (u2)-[:RATED {score: 3}]->(m6)

MERGE (u3)-[:WATCHED {fecha: date("2026-11-03")}]->(m4)
MERGE (u3)-[:RATED {score: 5}]->(m4)
MERGE (u3)-[:WATCHED {fecha: date("2026-11-07")}]->(m3)
MERGE (u3)-[:RATED {score: 4}]->(m3)

MERGE (u4)-[:WATCHED {fecha: date("2026-11-05")}]->(m3)
MERGE (u4)-[:RATED {score: 4}]->(m3)
MERGE (u4)-[:WATCHED {fecha: date("2026-11-08")}]->(m4)
MERGE (u4)-[:RATED {score: 5}]->(m4)

MERGE (u5)-[:WATCHED {fecha: date("2026-11-06")}]->(m2)
MERGE (u5)-[:RATED {score: 5}]->(m2)
MERGE (u5)-[:WATCHED {fecha: date("2026-11-09")}]->(m5)
MERGE (u5)-[:RATED {score: 4}]->(m5)

MERGE (u6)-[:WATCHED {fecha: date("2026-11-07")}]->(m5)
MERGE (u6)-[:RATED {score: 5}]->(m5)
MERGE (u6)-[:WATCHED {fecha: date("2026-11-10")}]->(m6)
MERGE (u6)-[:RATED {score: 3}]->(m6);
