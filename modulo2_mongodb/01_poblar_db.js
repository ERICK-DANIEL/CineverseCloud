// Módulo 2 - Poblamiento inicial de cineverse_db
// Ejecución: mongosh modulo2_mongodb/01_poblar_db.js

db = db.getSiblingDB("cineverse_db");

// Limpiar colecciones para que el script sea 100% reproducible
db.users.drop();
db.media_catalog.drop();
db.playback_sessions.drop();

// 1. Colección users (10 documentos)
db.users.insertMany([
  { _id: "USR-01", nombre: "Ana López", email: "ana.lopez@cineverse.mx", country: "MX", plan: "Premium", ultimas_busquedas: ["Duna", "Sci-Fi", "4K-HDR", "Christopher Nolan"] },
  { _id: "USR-02", nombre: "Carlos Méndez", email: "carlos.mendez@cineverse.mx", country: "MX", plan: "Premium", ultimas_busquedas: ["Interestelar", "Spider-Man", "Animación"] },
  { _id: "USR-03", nombre: "Sofía Ramírez", email: "sofia.ramirez@cineverse.co", country: "CO", plan: "Básico", ultimas_busquedas: ["Parásitos", "Drama"] },
  { _id: "USR-04", nombre: "Diego Torres", email: "diego.torres@cineverse.ar", country: "AR", plan: "Premium", ultimas_busquedas: ["Ex Machina", "Suspenso", "A24"] },
  { _id: "USR-05", nombre: "Lucía Fernández", email: "lucia.fernandez@cineverse.es", country: "ES", plan: "Premium", ultimas_busquedas: ["Blade Runner", "Sci-Fi"] },
  { _id: "USR-06", nombre: "Mateo Silva", email: "mateo.silva@cineverse.cl", country: "CL", plan: "Básico", ultimas_busquedas: ["Jurassic World", "Acción"] },
  { _id: "USR-07", nombre: "Valeria Cruz", email: "valeria.cruz@cineverse.mx", country: "MX", plan: "Premium", ultimas_busquedas: ["El Origen", "Nolan"] },
  { _id: "USR-08", nombre: "Andrés Morales", email: "andres.morales@cineverse.co", country: "CO", plan: "Básico", ultimas_busquedas: ["Rebel Moon", "Acción"] },
  { _id: "USR-09", nombre: "Camila Rojas", email: "camila.rojas@cineverse.ar", country: "AR", plan: "Premium", ultimas_busquedas: ["Todo en todas partes", "Comedia"] },
  { _id: "USR-10", nombre: "Javier Ortega", email: "javier.ortega@cineverse.mx", country: "MX", plan: "Premium", ultimas_busquedas: ["Duna", "Interestelar", "Parásitos"] }
]);

// 2. Colección media_catalog (10 documentos con reparto y especificaciones técnicas embebidas)
db.media_catalog.insertMany([
  {
    _id: "MOV-101",
    titulo: "Duna: Parte Dos",
    anio_estreno: 2024,
    duracion_minutos: 166,
    calificacion_critica: 8.8,
    distribuidora: "Warner Bros. Pictures",
    generos: ["Sci-Fi", "Aventura", "Drama"],
    director: { id: "PER-001", nombre: "Denis Villeneuve", premio: "Premio Canadian Screen a Mejor Dirección" },
    reparto: [
      { id: "PER-101", nombre: "Timothée Chalamet", personaje: "Paul Atreides" },
      { id: "PER-102", nombre: "Zendaya", personaje: "Chani" },
      { id: "PER-103", nombre: "Rebecca Ferguson", personaje: "Lady Jessica" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "HEVC-10bit",
      pistas_audio: [
        { idioma: "en-US", formato: "Dolby Atmos" },
        { idioma: "es-MX", formato: "Dolby Digital 5.1" },
        { idioma: "fr-FR", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US", "pt-BR"]
    }
  },
  {
    _id: "MOV-102",
    titulo: "Interestelar",
    anio_estreno: 2014,
    duracion_minutos: 169,
    calificacion_critica: 8.7,
    distribuidora: "Paramount Pictures",
    generos: ["Sci-Fi", "Drama", "Aventura"],
    director: { id: "PER-002", nombre: "Christopher Nolan", premio: "Óscar a Mejor Dirección" },
    reparto: [
      { id: "PER-104", nombre: "Matthew McConaughey", personaje: "Cooper" },
      { id: "PER-105", nombre: "Anne Hathaway", personaje: "Brand" },
      { id: "PER-106", nombre: "Jessica Chastain", personaje: "Murph" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "HEVC-10bit",
      pistas_audio: [
        { idioma: "en-US", formato: "DTS-HD MA 5.1" },
        { idioma: "es-MX", formato: "Dolby Digital 5.1" },
        { idioma: "es-ES", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US"]
    }
  },
  {
    _id: "MOV-103",
    titulo: "Ex Machina",
    anio_estreno: 2015,
    duracion_minutos: 108,
    calificacion_critica: 7.8,
    distribuidora: "A24 Films",
    generos: ["Sci-Fi", "Suspenso"],
    director: { id: "PER-003", nombre: "Alex Garland" },
    reparto: [
      { id: "PER-107", nombre: "Alicia Vikander", personaje: "Ava" },
      { id: "PER-108", nombre: "Domhnall Gleeson", personaje: "Caleb" },
      { id: "PER-109", nombre: "Oscar Isaac", personaje: "Nathan" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "AV1",
      pistas_audio: [
        { idioma: "en-US", formato: "DTS:X" },
        { idioma: "fr-FR", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US", "fr-FR"]
    }
  },
  {
    _id: "MOV-104",
    titulo: "Parásitos",
    anio_estreno: 2019,
    duracion_minutos: 132,
    calificacion_critica: 9.2,
    distribuidora: "NEON",
    generos: ["Suspenso", "Drama", "Comedia"],
    director: { id: "PER-004", nombre: "Bong Joon-ho", premio: "Óscar a Mejor Dirección" },
    reparto: [
      { id: "PER-110", nombre: "Song Kang-ho", personaje: "Kim Ki-taek" },
      { id: "PER-111", nombre: "Lee Sun-kyun", personaje: "Park Dong-ik" },
      { id: "PER-112", nombre: "Cho Yeo-jeong", personaje: "Choi Yeon-gyo" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "HEVC-10bit",
      pistas_audio: [
        { idioma: "ko-KR", formato: "Dolby Atmos" },
        { idioma: "es-MX", formato: "Estéreo 2.0" },
        { idioma: "en-US", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US", "ko-KR"]
    }
  },
  {
    _id: "MOV-105",
    titulo: "Spider-Man: A través del Spider-Verso",
    anio_estreno: 2023,
    duracion_minutos: 140,
    calificacion_critica: 8.6,
    distribuidora: "Sony Pictures Animation",
    generos: ["Animación", "Sci-Fi", "Acción"],
    director: { id: "PER-005", nombre: "Joaquim Dos Santos", premio: "Premio Annie a Mejor Dirección" },
    reparto: [
      { id: "PER-113", nombre: "Shameik Moore", personaje: "Miles Morales" },
      { id: "PER-114", nombre: "Hailee Steinfeld", personaje: "Gwen Stacy" },
      { id: "PER-109", nombre: "Oscar Isaac", personaje: "Miguel O'Hara" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "HEVC-10bit",
      pistas_audio: [
        { idioma: "en-US", formato: "Dolby Atmos" },
        { idioma: "es-MX", formato: "Dolby Atmos" },
        { idioma: "pt-BR", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US", "pt-BR"]
    }
  },
  {
    _id: "MOV-106",
    titulo: "Jurassic World: Dominio",
    anio_estreno: 2022,
    duracion_minutos: 147,
    calificacion_critica: 6.4,
    distribuidora: "Universal Pictures",
    generos: ["Sci-Fi", "Acción", "Aventura"],
    director: { id: "PER-006", nombre: "Colin Trevorrow" },
    reparto: [
      { id: "PER-115", nombre: "Chris Pratt", personaje: "Owen Grady" },
      { id: "PER-116", nombre: "Bryce Dallas Howard", personaje: "Claire Dearing" },
      { id: "PER-117", nombre: "Laura Dern", personaje: "Ellie Sattler" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-SDR",
      codec_video: "H.264",
      pistas_audio: [
        { idioma: "en-US", formato: "DTS:X" },
        { idioma: "es-MX", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US"]
    }
  },
  {
    _id: "MOV-107",
    titulo: "Rebel Moon: Parte Uno",
    anio_estreno: 2023,
    duracion_minutos: 134,
    calificacion_critica: 5.6,
    distribuidora: "Stone Quarry Productions",
    generos: ["Sci-Fi", "Acción"],
    director: { id: "PER-007", nombre: "Zack Snyder" },
    reparto: [
      { id: "PER-118", nombre: "Sofia Boutella", personaje: "Kora" },
      { id: "PER-119", nombre: "Djimon Hounsou", personaje: "Titus" },
      { id: "PER-120", nombre: "Ed Skrein", personaje: "Atticus Noble" }
    ],
    especificaciones_tecnicas: {
      resolucion: "1080p",
      codec_video: "H.264",
      pistas_audio: [
        { idioma: "en-US", formato: "Dolby Digital Plus 5.1" },
        { idioma: "es-MX", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US"]
    }
  },
  {
    _id: "MOV-108",
    titulo: "El Origen",
    anio_estreno: 2010,
    duracion_minutos: 148,
    calificacion_critica: 8.8,
    distribuidora: "Warner Bros. Pictures",
    generos: ["Sci-Fi", "Acción", "Suspenso"],
    director: { id: "PER-002", nombre: "Christopher Nolan", premio: "Óscar a Mejor Dirección" },
    reparto: [
      { id: "PER-121", nombre: "Leonardo DiCaprio", personaje: "Dom Cobb" },
      { id: "PER-122", nombre: "Joseph Gordon-Levitt", personaje: "Arthur" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "HEVC-10bit",
      pistas_audio: [
        { idioma: "en-US", formato: "DTS-HD MA 5.1" },
        { idioma: "es-MX", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US"]
    }
  },
  {
    _id: "MOV-109",
    titulo: "Blade Runner 2049",
    anio_estreno: 2017,
    duracion_minutos: 164,
    calificacion_critica: 8.4,
    distribuidora: "Sony Pictures",
    generos: ["Sci-Fi", "Drama", "Suspenso"],
    director: { id: "PER-001", nombre: "Denis Villeneuve", premio: "Premio Canadian Screen a Mejor Dirección" },
    reparto: [
      { id: "PER-123", nombre: "Ryan Gosling", personaje: "Agente K" },
      { id: "PER-124", nombre: "Harrison Ford", personaje: "Rick Deckard" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "HEVC-10bit",
      pistas_audio: [
        { idioma: "en-US", formato: "Dolby Atmos" },
        { idioma: "es-MX", formato: "Dolby Atmos" }
      ],
      subtitulos: ["es-MX", "en-US"]
    }
  },
  {
    _id: "MOV-110",
    titulo: "Todo en todas partes al mismo tiempo",
    anio_estreno: 2022,
    duracion_minutos: 139,
    calificacion_critica: 8.9,
    distribuidora: "A24 Films",
    generos: ["Sci-Fi", "Comedia", "Acción"],
    director: { id: "PER-008", nombre: "Daniel Kwan", premio: "Óscar a Mejor Dirección" },
    reparto: [
      { id: "PER-125", nombre: "Michelle Yeoh", personaje: "Evelyn Wang" },
      { id: "PER-126", nombre: "Ke Huy Quan", personaje: "Waymond Wang" }
    ],
    especificaciones_tecnicas: {
      resolucion: "4K-HDR",
      codec_video: "AV1",
      pistas_audio: [
        { idioma: "en-US", formato: "Dolby Atmos" },
        { idioma: "es-MX", formato: "Dolby Digital 5.1" }
      ],
      subtitulos: ["es-MX", "en-US"]
    }
  }
]);

// 3. Colección playback_sessions (12 documentos referenciando a users y media_catalog)
db.playback_sessions.insertMany([
  { _id: "SES-001", user_id: "USR-01", movie_id: "MOV-101", country: "MX", fecha_inicio: new Date("2026-11-01T20:00:00Z"), minutos_reproducidos: 166, dispositivo: "SmartTV" },
  { _id: "SES-002", user_id: "USR-02", movie_id: "MOV-101", country: "MX", fecha_inicio: new Date("2026-11-02T21:15:00Z"), minutos_reproducidos: 150, dispositivo: "Web" },
  { _id: "SES-003", user_id: "USR-03", movie_id: "MOV-104", country: "CO", fecha_inicio: new Date("2026-11-03T19:30:00Z"), minutos_reproducidos: 132, dispositivo: "Mobile" },
  { _id: "SES-004", user_id: "USR-01", movie_id: "MOV-102", country: "MX", fecha_inicio: new Date("2026-11-04T22:00:00Z"), minutos_reproducidos: 169, dispositivo: "SmartTV" },
  { _id: "SES-005", user_id: "USR-04", movie_id: "MOV-103", country: "AR", fecha_inicio: new Date("2026-11-05T18:45:00Z"), minutos_reproducidos: 108, dispositivo: "Web" },
  { _id: "SES-006", user_id: "USR-05", movie_id: "MOV-109", country: "ES", fecha_inicio: new Date("2026-11-06T20:10:00Z"), minutos_reproducidos: 164, dispositivo: "SmartTV" },
  { _id: "SES-007", user_id: "USR-06", movie_id: "MOV-105", country: "CL", fecha_inicio: new Date("2026-11-07T17:00:00Z"), minutos_reproducidos: 140, dispositivo: "Tablet" },
  { _id: "SES-008", user_id: "USR-07", movie_id: "MOV-108", country: "MX", fecha_inicio: new Date("2026-11-08T23:00:00Z"), minutos_reproducidos: 148, dispositivo: "SmartTV" },
  { _id: "SES-009", user_id: "USR-08", movie_id: "MOV-102", country: "CO", fecha_inicio: new Date("2026-11-09T21:00:00Z"), minutos_reproducidos: 160, dispositivo: "Web" },
  { _id: "SES-010", user_id: "USR-09", movie_id: "MOV-110", country: "AR", fecha_inicio: new Date("2026-11-10T19:00:00Z"), minutos_reproducidos: 139, dispositivo: "SmartTV" },
  { _id: "SES-011", user_id: "USR-10", movie_id: "MOV-105", country: "MX", fecha_inicio: new Date("2026-11-11T20:30:00Z"), minutos_reproducidos: 135, dispositivo: "SmartTV" },
  { _id: "SES-012", user_id: "USR-10", movie_id: "MOV-104", country: "MX", fecha_inicio: new Date("2026-11-12T22:15:00Z"), minutos_reproducidos: 120, dispositivo: "Mobile" }
]);

print("Base cineverse_db poblada correctamente:");
print("  users:", db.users.countDocuments());
print("  media_catalog:", db.media_catalog.countDocuments());
print("  playback_sessions:", db.playback_sessions.countDocuments());
