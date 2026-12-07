# KAIROS TUTOR 6.0 · Acompañamiento tutorial — MVC

Refactorización del HTML original para alojamiento estático. Se conservan los estilos, cuatro imágenes binarias originales, textos, materiales y módulos de la fuente. El código se distribuye en modelos, vistas, controladores, servicios, datos y módulos de integración. No requiere backend ni compilación.

## Ejecutar en Visual Studio Code
1. Descomprime el ZIP y abre la carpeta que contiene `index.html`.
2. Instala la extensión Live Server si no la tienes.
3. Abre `index.html` con **Open with Live Server**. No abras el archivo directamente por `file://`, porque utiliza módulos ES.
4. Usa un navegador moderno. No se requiere `npm install` ni `npm run build`.

## GitHub y Vercel
1. Crea un repositorio y sube el contenido de esta carpeta, no el ZIP. `index.html` debe estar en la raíz del repositorio.
2. En Vercel importa el repositorio desde Add New → Project.
3. Selecciona Other como framework, raíz `./`, sin comando de compilación; si se solicita, usa `.` como directorio de salida.
4. Pulsa Deploy. Las rutas usan hash; no requieren reescritura del servidor.
5. Comprueba los módulos desde la URL publicada antes de usar el prototipo en una presentación.

## Datos y respaldos
Los datos se guardan en LocalStorage por origen (protocolo, dominio y puerto) y perfil de navegador. Las claves originales se conservan para compatibilidad. No se comparten automáticamente entre equipos o usuarios. Exporta el respaldo completo desde la interfaz y restáuralo en el nuevo origen. Se admite también el JSON antiguo de registros tutoriales. La restauración solicita confirmación y descarga una copia previa. No borres los datos del navegador sin respaldo.

**Privacidad:** usar únicamente datos ficticios. No existe autenticación segura, autorización institucional ni almacenamiento protegido para expedientes reales. No subir respaldos al repositorio. Los datos corruptos se protegen contra sobrescritura; si ocurre un error, conserva una copia de las claves antes de intentar recuperarlos. Las voces dependen del navegador; la lectura XLSX requiere compatibilidad con DecompressionStream.

## Mantenimiento y pruebas
- `js/models/`: reglas y consultas; `js/views/`: plantillas; `js/controllers/`: interacción y coordinación.
- `js/modules/`: integración y extensiones originales; algunos módulos históricos aún combinan responsabilidades mediante un contexto compartido.
- `js/core/Storage.js`: acceso persistente centralizado; `Router.js`: navegación; `Events.js`: acciones delegadas sin eval.
- `js/data/`: contenidos y catálogos; `js/services/`: exportación, lectura, impresión y voz.
- `css/`: siete hojas originales en orden de cascada; `assets/images/`: recursos originales.
- Para probar reglas y almacenamiento en memoria, con Node.js instalado ejecuta `npm test` (sin instalar dependencias). Consulta `docs/PRUEBAS_FUNCIONALES.md` para los resultados y limitaciones.

## Novedades 6.0
- La bienvenida es una vista independiente; elige Rino o Rina para entrar. Cambiar asistente regresa a la bienvenida sin borrar datos. Una selección válida se recupera al recargar.
- Se retiró EXPERIENCE para jurados de la navegación y del código activo. La evaluación externa se realizará con Google Forms, Sheets y Drive, administrados por separado; no hay enlaces inventados ni sincronización automática.
- El asistente flotante consulta los registros tutoriales locales, reutiliza IRTK y propone acciones para revisión humana. No usa IA generativa ni servicios remotos.
- La voz requiere una voz española local del navegador. El historial es opcional y está desactivado de forma predeterminada; no guardar expedientes reales.
- Las acciones de intervención y agenda abren borradores; el tutor completa y confirma el registro desde el formulario original.
- Pruebas unitarias: 23 grupos aprobados. La prueba HTTP en Chromium fue bloqueada por el entorno; validar la interfaz antes de presentar.
