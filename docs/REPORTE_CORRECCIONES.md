# Correcciones y decisiones
- HTML monolítico: se separó la estructura, cascada CSS y scripts; se corrigió marcado suelto y la estructura de head/body.
- Recursos Base64: extracción por contenido binario, deduplicación exacta y extensión según formato real. Los hashes constan en recursos-originales.json.
- Funciones redefinidas: inicialización secuencial y registro de contexto para conservar la composición histórica, en lugar de descartar extensiones.
- Acceso disperso a LocalStorage: servicio único con validación, respaldos y protección frente a datos inválidos. Se conservan claves previas.
- Eventos inline: migración de los eventos declarativos a delegación por acciones permitidas. Se mantienen listeners específicos y el botón de impresión del cuadernillo exportado.
- Rutas: hash para soportar alojamiento estático.
- Demostración EXPERIENCE: persistencia separada de registros principales.
- Se añadieron avisos de uso con datos ficticios. No se ha realizado comparación visual pixel a pixel ni auditoría exhaustiva de XSS o privacidad de todos los datos históricos.
