# Justificación del Esquema BSON (`cineverse_db`)

En MongoDB se combinó el **modelo embebido** y el **modelo referenciado** según el patrón de lectura y crecimiento de cada colección:

1. **Documentos embebidos en `media_catalog` (`reparto` y `especificaciones_tecnicas`):**
   - **Por qué:** Al abrir la ficha de una película en streaming, siempre se consultan juntos su reparto, resolución, pistas de audio y subtítulos. Además, es un conjunto pequeño y acotado de datos que rara vez cambia.
   - **Ventaja:** Permite renderizar la ficha completa en **una sola lectura** sin `JOIN` (`$lookup`), eliminando la latencia bajo alta concurrencia que existía en el motor relacional.

2. **Referencias en `playback_sessions` (`user_id` y `movie_id`):**
   - **Por qué:** Las sesiones de reproducción crecen de forma ilimitada (telemetría continua de millones de eventos). Embeberlas dentro de `users` o `media_catalog` provocaría crecimiento sin límite y superaría el límite de **16 MB por documento** de BSON.
   - **Ventaja:** Mantiene los documentos de `users` y `media_catalog` ligeros, evita duplicar metadatos en cada evento de reproducción y facilita el escalado horizontal (sharding) sobre `playback_sessions`.
