# Módulo 4: Distribución, Escalabilidad y Teorema CAP

## 1. Selección de Shard Key (`playback_sessions`)

La colección playback_sessions recibe un volumen alto y continuo de escrituras (telemetría de reproducción). Se comparan dos candidatas de Shard Key:

| Criterio                    | Clave monótona (`{ fecha_inicio: 1 }` o `{ _id: 1 }`)                          | Clave compuesta zonal (`{ country: 1, user_id: 'hashed' }`)                          |
| --------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Distribución de escrituras  | Desbalanceada: todas las sesiones nuevas van al mismo shard (el último rango). | Uniforme: el hash de `user_id` reparte las escrituras entre los shards de cada zona. |
| Riesgo de cuello de botella | Alto (_hot shard_ de escritura bajo alta concurrencia).                        | Bajo: evita concentración en un solo nodo.                                           |
| Localidad geográfica        | Ninguna; mezcla usuarios de todos los países.                                  | Alta: `country` agrupa datos por región (menor latencia y cumplimiento zonal).       |
| Consultas por rango         | Buenas para rangos de fecha, pero saturan un solo shard al escribir.           | Eficientes para consultas por país y usuario (alineado al índice del Módulo 2).      |

**Decisión y justificación:**  
Se elige **`{ country: 1, user_id: 'hashed' }`** porque evita el cuello de botella de escritura propio de las claves monótonas. Mientras una clave por fecha o ID incremental concentra todas las inserciones en un único shard, combinar el prefijo zonal `country` con `user_id: 'hashed'` garantiza alta cardinalidad y distribuye las sesiones concurrentes de forma equilibrada en el clúster.

---

## 2. Replica Set de 3 Nodos

Para asegurar alta disponibilidad y tolerancia a fallos, cada shard opera como un **Replica Set de 3 nodos** (1 Primario y 2 Secundarios):

```mermaid
flowchart LR
    Cliente["Aplicación / Cliente"] -->|"Escrituras (w: 'majority')"| Primario["Nodo Primario"]
    Primario -->|"Replicación Oplog"| Sec1["Secundario 1"]
    Primario -->|"Replicación Oplog"| Sec2["Secundario 2"]
    Sec1 <-->|"Heartbeat (2s) / Elección"| Sec2
    Primario <-->|"Heartbeat (2s)"| Sec1
    Primario <-->|"Heartbeat (2s)"| Sec2
```

### Funcionamiento

- **Primario:** Recibe todas las operaciones de escritura y las registra en su _oplog_ (registro de operaciones).
- **Secundarios (2 nodos):** Replican de forma continua el _oplog_ del primario para mantener una copia actualizada y estar listos para relevarlo si falla.

### Papel de `writeConcern: { w: 'majority' }`

- Indica que una escritura solo se confirma al cliente cuando ha sido aplicada en la **mayoría de los nodos con derecho a voto** (en un Replica Set de 3 nodos, al menos **2 nodos**: el Primario y 1 Secundario).
- Evita pérdida de datos y _rollbacks_ si el Primario cae inmediatamente después de responder al cliente.

### Proceso de elección automática (Failover)

1. Los 3 nodos intercambian señales de vida (_heartbeats_) cada 2 segundos.
2. Si el Primario deja de responder durante el tiempo límite (10 segundos por defecto), los Secundarios detectan la caída e inician una elección.
3. El Secundario con el _oplog_ más actualizado solicita votos; al alcanzar la mayoría (2 de 3 nodos), se promueve automáticamente a **nuevo Primario** en pocos segundos sin intervención manual.
4. Cuando el antiguo Primario vuelve en línea, se reincorpora como Secundario y sincroniza los cambios faltantes.

---

## 3. Matriz CAP Simplificada

En un sistema distribuido real la tolerancia a particiones (P) es obligatoria; por ello, cada subdominio de CineVerse Cloud prioriza Disponibilidad (A) o Consistencia (C) según lo critico:

| Subdominio                  | Clasificación CAP          | Modelo                           | Prioridad operativa      | Justificación                                                                                                                                                                                                                   |
| --------------------------- | -------------------------- | -------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Catálogo y Streaming**    | Disponibilidad + Partición | **BASE** (Consistencia eventual) | Continuidad del servicio | Un usuario debe poder explorar el catálogo y reproducir video aunque exista una partición de red. Si una calificación o contador de minutos tarda unos segundos en sincronizarse entre réplicas, no afecta la experiencia.      |
| **Facturación y Licencias** | Consistencia + Partición   | **ACID** (Consistencia fuerte)   | Exactitud de los datos   | No se pueden permitir cobros duplicados, saldos inconsistentes ni reproducción de contenido sin licencia válida. Ante una partición, es preferible rechazar temporalmente la transacción antes que escribir datos incoherentes. |
