# Modelo de datos y persistencia
Claves admitidas en Storage.js:
- `kairos_v2_autogestivo`: objeto con `students`, `actions`, `badges`, `agenda` y datos adicionales de formación y seguimiento.
- `kairosEvidence38`: resultados de diagnóstico, conteo y distribución de respuestas.
- `kairosEvidenceHistory`: historial de diagnóstico.
- `kairos.assistant`: preferencia Rino o Rina.
- `kairos_lab_v1`: registros y mediciones de laboratorio.
- `kairos.experience.v1`: estado separado de la demostración.
- `kairos.private.v1`: clave reservada para datos locales de la aplicación.

Estudiante: id, name, group, subject, periods, history. Los parciales 1–3 registran hours, absent, assigned, delivered, grade y alert. Las intervenciones, reconocimientos y agenda pueden relacionarse por sid. El modelo de riesgo calcula el IRTK con las ponderaciones originales (ver `js/models/core-tutorial.js`); es un indicador orientativo. El servicio comprueba tipos, identificadores, duplicados y rangos de parciales, entre otros. El respaldo `{format:"KAIROS-backup", version:1, createdAt, entries}` contiene los valores JSON originales serializados por clave. Se preservan las claves antiguas sin una migración destructiva; cambiar de origen requiere exportar e importar.

No hay transacciones de servidor. El servicio intenta revertir escrituras si falla una restauración. Las cuotas dependen del navegador.
