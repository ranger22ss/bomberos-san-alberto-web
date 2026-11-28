# Portal privado

El portal conserva el ingreso de Supabase y la comprobación de usuarios activos en `web_internal_users`. Inspecciones conserva su formulario y sus dos documentos. Personal de planta añade checklists e informes de emergencias.

## Pendientes de Mauricio

- Listados de vehículos, herramientas, uniformes, equipos, cafetería y extintores.
- Campos definitivos del informe de emergencias (hay una base funcional).
- Nombres y correos de los usuarios autorizados; indicar si todos ingresarán a ambas secciones o si se necesitan permisos diferentes.

## Configuración

Editar `src/data/portalPlanta.js`: cada categoría admite elementos `{ id: 'codigo-unico', nombre: 'Texto a verificar' }`. Los identificadores deben ser únicos dentro de cada categoría. Los checklists vacíos tienen la descarga bloqueada. Cada categoría genera su propio PDF. Los campos de emergencia están en el mismo archivo y admiten texto, fecha, hora y textarea.

Los usuarios se crean en Supabase Authentication y se autorizan con su UUID en la tabla existente `web_internal_users`; consultar `supabase/web_internal_access.sql`. No colocar contraseñas, listas de correos ni claves administrativas en el frontend. Esta entrega mantiene los mismos permisos para los usuarios ya autorizados, sin crear cuentas ni ampliar la lista de personas con acceso.

## Documentos

Los datos de formularios se mantienen únicamente en memoria React; no se envían a Supabase ni se guardan en localStorage. La sesión de autenticación mantiene su persistencia anterior. Cambiar de sección elimina el formulario de personal de planta; descargar el documento antes de salir. Los PDF incluyen membrete, responsable, espacio de firma manuscrita, código y numeración de páginas. Las narraciones y listados largos continúan en páginas nuevas. Se reutiliza jsPDF de la página actual, que requiere que su script haya cargado.

## Validación

`npm run build`

`npm test -- --watchAll=false --runInBand --runTestsByPath src/components/PersonalPlanta.test.js src/services/documentosPlanta.test.js`

El test antiguo App.test.js pertenece al ejemplo inicial de Create React App y busca “learn react”; no valida esta web.
