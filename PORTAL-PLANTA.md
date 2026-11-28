# Portal privado

El portal conserva el ingreso de Supabase y la comprobación de usuarios activos en `web_internal_users`. Inspecciones conserva su formulario y sus dos documentos. Personal de planta añade checklists e informes de emergencias.

## Pendientes de Mauricio

- Listados de herramientas, uniformes, cafetería y extintores. Vehículos y equipos ya están configurados.
- Campos definitivos del informe de emergencias (hay una base funcional).
- Nombres y correos de los usuarios autorizados; indicar si todos ingresarán a ambas secciones o si se necesitan permisos diferentes.

## Configuración

Editar `src/data/portalPlanta.js`: cada categoría admite elementos `{ id: 'codigo-unico', nombre: 'Texto a verificar' }`. Los identificadores deben ser únicos dentro de cada categoría. Los checklists vacíos tienen la descarga bloqueada. Cada categoría genera su propio PDF. Los campos de emergencia están en el mismo archivo y admiten texto, fecha, hora y textarea.

Vehículos se configura en `src/data/vehiculosEstacion.js`: Móvil 01 - Despliegue rápido (20 ítems), Móvil 02 - Carrotanque (26) y Móvil 03 - Máquina extintora (48). Cada listado conserva sus ubicaciones, numeración y cantidades esperadas. Las dos entradas de Solkaflam del Móvil 03 permanecen separadas tal como fueron suministradas, y el diámetro pendiente del Móvil 01 no se inventa.

Antes de revisar, se debe seleccionar el vehículo e indicar si está presente. La ausencia inhabilita el checklist completo, borra sus respuestas anteriores y permite descargar únicamente una constancia de no revisión. Si está presente, todos sus elementos requieren “Correcto” o “No correcto”; admite observaciones por elemento y generales. Cada móvil conserva su propio estado temporal y genera su propio PDF con las cantidades esperadas. Estas cantidades no representan un conteo físico realizado.

## Equipos y revisión básica

`src/data/equiposEstacion.js` contiene los doce equipos, todos con cantidad 1. El MAC 3 se identificó por el usuario como una motobomba forestal; el motor de espalda, como una bomba similar a una fumigadora con botón. No se presume modelo, mezcla de combustible, presión, par de apriete ni intervalo técnico de mantenimiento.

El formulario es único para los doce equipos y genera un solo PDF. Cada equipo permite registrar su revisión, su indisponibilidad o su estado fuera de servicio. Los puntos incluyen inspección visual, fijaciones, alimentación, fugas, accesorios y prueba funcional correspondiente. Hay opciones “Correcto”, “No correcto” y “No verificado”; “No aplica” se limita a puntos dependientes del modelo. Toda respuesta distinta de “Correcto” exige una explicación. Una prueba no realizada nunca produce un resultado de funcionamiento comprobado.

La revisión es de guardia: no implica desarme, ajuste de tuercas, reparaciones, pruebas de fuerza o presión ni certificación de aptitud. El manual específico prevalece. Las motobombas se prueban con agua y condiciones de cebado del fabricante. Las herramientas hidráulicas no se inspeccionan buscando fugas con las manos. Los puntos y las pruebas deben adaptarse cuando la estación aporte modelos concretos.

Referencias generales de fabricantes (no equivalen al manual de los modelos de la estación): [Honda - bombas](https://powerequipment.honda.com/pumps/pump-troubleshooting), [HURST - revisión y mantenimiento](https://www.jawsoflife.com/posts/lets-talk-tool-maintenance), [STIHL - seguridad de motosierras](https://www.stihlusa.com/content/dam/stihl/vu/us/en/download-files/pdf-files/safety-manuals/Chainsaw-Safety-Manual_1.pdf).

## Presentación de los checklists

Todos los checklists usan `documentosChecklist.js`, reexportado por `documentosPlanta.js` para conservar las llamadas existentes. El PDF utiliza membrete, tablas con filas alternas, estados identificados por texto y color, resumen de verificaciones, títulos repetidos en continuaciones y firma. Las observaciones largas continúan en páginas adicionales sin perder texto. La apariencia del portal se ajusta a esa misma identidad institucional.

Los usuarios se crean en Supabase Authentication y se autorizan con su UUID en la tabla existente `web_internal_users`; consultar `supabase/web_internal_access.sql`. No colocar contraseñas, listas de correos ni claves administrativas en el frontend. Esta entrega mantiene los mismos permisos para los usuarios ya autorizados, sin crear cuentas ni ampliar la lista de personas con acceso.

## Documentos

Los datos de formularios se mantienen únicamente en memoria React; no se envían a Supabase ni se guardan en localStorage. La sesión de autenticación mantiene su persistencia anterior. Cambiar de sección elimina el formulario de personal de planta; descargar el documento antes de salir. Los PDF incluyen membrete, responsable, espacio de firma manuscrita, código y numeración de páginas. Las narraciones y listados largos continúan en páginas nuevas. Se reutiliza jsPDF de la página actual, que requiere que su script haya cargado.

## Validación

`npm run build`

`npm test -- --watchAll=false --runInBand --runTestsByPath src/components/PersonalPlanta.test.js src/services/documentosPlanta.test.js`

El test antiguo App.test.js pertenece al ejemplo inicial de Create React App y busca “learn react”; no valida esta web.

## Conductores

La sección Conductores ofrece los tres formatos originales: vehículos livianos (39 verificaciones), carrotanque (37) y máquina extintora (49). El catálogo está en `src/data/formatosConductores.json` y conserva referencias a las celdas de origen. Se eliminaron las columnas semanales; fecha, responsable y turno se registran en el encabezado común.

Cada PDF conserva código, versión y fecha de aprobación del formato, datos del vehículo, tablas C/NC, observaciones, firmas y seguimiento correctivo. La máquina incluye documentación SI/NO, entrega entre conductores, órdenes de servicio, esquema exterior con marcas numeradas y conclusiones del jefe de operaciones. Solo este formato admite No aplica, conforme a su nota original. Las dos preguntas de nivel de transmisión se mantienen como aparecen en el Excel.

Todas las verificaciones requieren respuesta. Los incumplimientos requieren observaciones y las marcas del esquema exterior requieren descripción. Los datos se mantienen en memoria y se descargan en PDF, sin almacenarse en la base de datos.