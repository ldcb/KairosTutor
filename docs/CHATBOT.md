# Asistente tutorial local

Rino y Rina comparten el mismo motor. No hay IA generativa, conexión externa ni diagnóstico clínico.

## Consultas
- ¿Cuántos estudiantes tengo registrados? / del grupo 3A
- ¿Cuáles presentan riesgo alto? / ¿Quién tiene más inasistencias?
- ¿Qué estudiantes han disminuido sus calificaciones? / ¿Cuáles tienen actividades pendientes?
- Seleccionar expediente: Analiza al estudiante seleccionado / ¿Cuál es su principal factor de riesgo? / ¿Qué me recomiendas hacer? / ¿Cómo ha evolucionado?
- Consultar intervenciones, agenda y reconocimientos.

Las respuestas utilizan las capturas guardadas en kairos_v2_autogestivo, o los datos ficticios iniciales en memoria si no hay registros guardados. El modelo IRTK conserva los pesos originales. Si no hay parcial, informa Sin captura. Los resultados no constituyen diagnóstico ni decisión automatizada.

## Arquitectura
ChatbotView presenta el panel; ChatbotController enlaza eventos y acciones; StudentContextService valida y lee la fuente autorizada; ChatbotModel procesa intenciones y calcula respuestas; ConversationModel mantiene historial opcional; LocalTutorialProvider encapsula el motor para una futura extensión. No se han implementado proveedores remotos.

El historial se conserva solo si se activa la preferencia. Los mensajes se separan por identificador de estudiante. El contexto seleccionado se mantiene en la sesión de la interfaz; puede ser necesario volver a seleccionar el expediente al recargar. Las acciones de borrador no guardan datos hasta que el tutor utiliza el formulario original.

## Límites
No comprende cualquier pregunta abierta. El conocimiento pedagógico se basa en orientaciones y casos ya incluidos en KAIROS. No inventa datos faltantes. La síntesis de voz depende del navegador y se limita a voces locales españolas; puede no estar disponible. LocalStorage no ofrece autenticación segura ni aislamiento institucional. Usar datos ficticios exclusivamente.
