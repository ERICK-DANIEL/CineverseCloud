// Módulo 2 - Optimización con Índice Compuesto y explain('executionStats')
// Ejecución: mongosh modulo2_mongodb/04_indexacion_explain.js

db = db.getSiblingDB("cineverse_db");

// Helper simple para imprimir el resumen del plan de ejecución
function mostrarResumenExplain(titulo, plan) {
  const win = plan.queryPlanner.winningPlan;
  const stats = plan.executionStats;
  const etapaPrincipal = win.stage;
  const subEtapa = win.inputStage ? win.inputStage.stage : null;

  print(`\n=== ${titulo} ===`);
  printjson({
    stage: subEtapa ? `${etapaPrincipal} -> ${subEtapa}` : etapaPrincipal,
    indexName: win.inputStage && win.inputStage.indexName ? win.inputStage.indexName : "Ninguno",
    nReturned: stats.nReturned,
    totalDocsExamined: stats.totalDocsExamined,
    totalKeysExamined: stats.totalKeysExamined,
    executionTimeMillis: stats.executionTimeMillis
  });
}

// Asegurar estado limpio sin índices secundarios para reproducir el COLLSCAN
db.playback_sessions.dropIndexes();

const filtro = { country: "MX", user_id: "USR-01" };

// 1. ANTES del índice -> COLLSCAN
const antes = db.playback_sessions.find(filtro).explain("executionStats");
mostrarResumenExplain("ANTES del índice compuesto (COLLSCAN)", antes);

// 2. Crear índice compuesto en playback_sessions
print("\nCreando índice compuesto { country: 1, user_id: 1 }...");
db.playback_sessions.createIndex({ country: 1, user_id: 1 }, { name: "idx_country_user" });

// 3. DESPUÉS del índice -> IXSCAN
const despues = db.playback_sessions.find(filtro).explain("executionStats");
mostrarResumenExplain("DESPUÉS del índice compuesto (IXSCAN)", despues);
