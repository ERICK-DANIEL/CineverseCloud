**Proyecto Integrador: Cineverse Cloud**

*Ingeniería y Modelado de una Plataforma Políglota NoSQL para Streaming Multimedia y Grafo Social*

**1\. Contexto Operativo y Planteamiento del Problema**

CineVerse Cloud es una plataforma de streaming multimedia cuyo crecimiento en catálogo, telemetría de reproducción e interacciones sociales llevó al límite a su base de datos relacional monolítica. El diagnóstico identificó cuatro problemas críticos que impiden operar con eficiencia:

**1\. Ingesta de Datos Semiestructurados:** Las distribuidoras envían metadatos de películas en esquemas XML heterogéneos y cambiantes que no se adaptan a tablas relacionales rígidas.

**2\. Latencia en Catálogo y Telemetría:** Renderizar la ficha de una película exige múltiples sentencias JOIN simultáneas, elevando la latencia de respuesta bajo alta concurrencia.

**3\. Recomendaciones Sociales en Grafos:** Las recomendaciones basadas en amigos y la detección de cuentas compartidas requieren consultas recursivas que saturan la memoria del motor SQL.

**4\. Límite de Escalabilidad Horizontal:** El servidor único alcanzó su límite físico de escalabilidad vertical y no admite fragmentación horizontal transparente.

**Misión del Equipo:** Diseñar e implementar un prototipo funcional basado en Persistencia Políglota NoSQL que resuelva cada uno de estos cuatro vectores utilizando el motor adecuado.

**2\. Objetivos y Competencias a Evidenciar**

* Consultar y transformar datos semiestructurados mediante XPath y XQuery FLWOR.  
* Modelar colecciones en MongoDB resolviendo el compromiso entre documentos embebidos y referencias.  
* Construir pipelines en el Aggregation Framework y validar índices con explain('executionStats').  
* Modelar un grafo de propiedades en Neo4j y resolver recomendaciones con Cypher.  
* Fundamentar estrategias de Sharding, Replica Sets y compromisos del Teorema CAP.

**3\. Requerimientos Técnicos por Módulo**

**Módulo 1: Datos Semiestructurados \- XML, XPath y XQuery**

A partir de un archivo de sindicación de catálogo (syndication\_feed.xml) con al menos 5 películas de distintas distribuidoras, implementar:

* **Consultas XPath:** Dos Consultas XPath: 1\) Obtener títulos en resolución «4K-HDR» con pista de audio «es-MX»; 2\) Extraer directores con atributo de premio en películas del género «Sci-Fi».  
* **Transformación XQuery:** Una Expresión XQuery FLWOR: Filtrar películas con calificación crítica mayor a 7.5, ordenarlas descendentemente por año de estreno y generar una salida XML/JSON limpia lista para ingesta en MongoDB.

**Módulo 2: Base de Datos Orientada a Documentos \- MongoDB y MQL**

Diseñar y poblar la base de datos «cineverse\_db» con datos de prueba representativos (al menos 10 documentos por colección):

* **Esquema BSON:** Tres Colecciones BSON: users, media\_catalog (con reparto y especificaciones técnicas embebidas) y playback\_sessions (referenciando al usuario y la película). Justificar brevemente la decisión de embebido frente a referencia.  
* **Operaciones MQL:** Dos Operaciones CRUD Avanzadas: 1\) Consulta con \$elemMatch sobre arreglos internos; 2\) Actualización controlada con \$push, \$each y \$slice para mantener las últimas 5 búsquedas del usuario.  
* **Agregaciones:** Dos Pipelines en Aggregation Framework: 1\) Top 5 de contenidos por minutos totales reproducidos uniendo (\$lookup) sesiones y catálogo; 2\) Conteo y calificación promedio por género desarmando arreglos con \$unwind.  
* **Indexación:** Optimización con Índice: Crear un índice compuesto en media\_catalog o playback\_sessions y documentar con explain('executionStats') el cambio de COLLSCAN a IXSCAN.

**Módulo 3: Base de Datos Orientada a Grafos \- Neo4j y Cypher**

Construir el grafo de propiedades «cineverse\_graph» en Neo4j:

* **Modelo de Grafo:** Nodos (:User), (:Movie), (:Person) y (:Genre), conectados mediante relaciones con propiedades como \[:FOLLOWS\], \[:WATCHED\], \[:RATED {score}\] y \[:DIRECTED\].  
* **Script de Carga:** Script DDL/DML reproducible con restricciones de unicidad (CONSTRAINT) y sentencias MERGE para cargar al menos 6 usuarios, 6 películas y sus interacciones.  
* **Consultas y Profiling:** Dos Consultas Cypher: 1\) Recomendación social colaborativa (películas calificadas con 4 o más por amigos que sigo y aún no he visto); 2\) Cálculo de camino mínimo con shortestPath() entre dos usuarios o entre un usuario y una película. Incluir captura de PROFILE.

**Módulo 4: Distribución, Escalabilidad y Teorema CAP**

Elaborar un análisis técnico escrito (sin necesidad de desplegar un clúster físico distribuido) que cubra:

* **Selección de Shard Key:** Comparativa de dos candidatas de Shard Key para playback\_sessions (clave monótona por fecha/ID frente a clave compuesta zonal { country: 1, user\_id: 'hashed' }), justificando cuál evita cuellos de botella de escritura.  
* **Replica Set:** Diagrama y explicación de un Replica Set de 3 nodos (Primario y 2 Secundarios), detallando el papel de writeConcern: { w: 'majority' } y el proceso de elección automática ante caída del primario.  
* **Matriz CAP:** Matriz CAP simplificada que clasifique Catálogo/Streaming (AP \- BASE) frente a Facturación/Licencias (CP \- ACID).

**Módulo 5: Integración Funcional y Demostración Local**

Integrar los módulos mediante instalación directa en equipo local o instancias gratuitas en la nube (por ejemplo, MongoDB Community o Atlas junto con Neo4j Desktop o AuraDB):

* **Script End-to-End:** Desarrollar un script sencillo en Python o Node.js que lea una película del archivo XML, la inserte en MongoDB, cree su nodo y relación en Neo4j y ejecute en consola la consulta de recomendación social.  
* **Demostración:** Realizar una demostración breve en vivo ejecutando el flujo completo y explicando las decisiones de modelado.

**4\. Plan de Trabajo en 2 Semanas**

El proyecto está dimensionado para completarse de forma ágil en 2 semanas de trabajo:

| Semana | Módulos | Entregables Clave |
| :---- | :---- | :---- |
| Semana 1 | Módulos 1 y 2:XML y MongoDB | • Archivo syndication\_feed.xml, 2 consultas XPath y 1 XQuery FLWOR.• Base cineverse\_db en MongoDB con 3 colecciones pobladas.• 2 operaciones CRUD, 2 pipelines de agregación e índice con explain(). |
| Semana 2 | Módulos 3, 4 y 5:Neo4j, CAP e Integración | • Grafo cineverse\_graph en Neo4j con script MERGE, 2 consultas Cypher y PROFILE.• Documento breve de análisis de Shard Key, Replica Set y Matriz CAP.• Script de integración en Python o Node.js ejecutándose en entorno local o nube y demostración final. |

**5\. Lineamientos Técnicos de Entrega**

* **Repositorio:** Reproducibilidad: Entregar los scripts XML, MQL, Cypher y de integración organizados en un repositorio limpio con instrucciones claras de ejecución local o en la nube.  
* **Criterio Arquitectónico:** Justificación de Diseño: Documentar de forma concisa por qué se embebieron o referenciaron los datos en MongoDB y por qué se eligió la Shard Key propuesta.  
* **Validación:** Evidencia de Ejecución: Incluir las salidas de explain('executionStats') y PROFILE junto con la ejecución en vivo del script integrador.