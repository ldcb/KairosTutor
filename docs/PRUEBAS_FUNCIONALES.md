# Pruebas de KAIROS 6.0

## Ejecutadas
- `npm test`: 9 grupos originales de riesgo y almacenamiento y 14 nuevos de chatbot, todos aprobados. Consulte resultados-6.0.txt.
- Chromium: intento de navegación HTTP local bloqueado con ERR_BLOCKED_BY_ADMINISTRATOR antes de cargar la interfaz. No se considera aprobado.
- Comprobación sintáctica de todos los módulos JS; comprobación de rutas de importación locales y del ZIP.

## Pendientes
Verificar manualmente mediante Live Server: bienvenida Rino/Rina, recarga, cambio de asistente, menú sin jurados, todos los módulos, panel móvil, voz local, botones de acciones y formularios, respaldo/restauración, importación XLSX, impresión, persistencia real y despliegue Vercel. No se ejecutaron pruebas completas de Firefox o Edge ni auditoría de seguridad.

Los registros de pruebas de navegación e interacciones anteriores corresponden exclusivamente a 5.5; no son evidencia de validación de 6.0.
