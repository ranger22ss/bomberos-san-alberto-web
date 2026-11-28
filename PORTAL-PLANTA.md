# Portal privado

El portal conserva el ingreso de Supabase y la comprobaci�n de usuarios activos en `web_internal_users`. Inspecciones conserva su formulario y sus dos documentos. Personal de planta a�ade checklists e informes de emergencias.

## Pendientes de Mauricio

- Listados de veh�culos, herramientas, uniformes, equipos, cafeter�a y extintores.
- Campos definitivos del informe de emergencias (hay una base funcional).
- Nombres y correos de los usuarios autorizados; indicar si todos ingresar�n a ambas secciones o si se necesitan permisos diferentes.

## Configuraci�n

Editar `src/data/portalPlanta.js`: cada categor�a admite elementos `{ id: 'codigo-unico', nombre: 'Texto a verificar' }`. Los identificadores deben ser �nicos dentro de cada categor�a. Los checklists vac�os tienen la descarga bloqueada. Cada categor�a genera su propio PDF. Los campos de emergencia est�n en el mismo archivo y admiten texto, fecha, hora y textarea.

Los usuarios se crean en Supabase Authentication y se autorizan con su UUID en la tabla existente `web_internal_users`; consultar `supabase/web_internal_access.sql`. No colocar contrase�as, listas de correos ni claves administrativas en el frontend. Esta entrega mantiene los mismos permisos para los usuarios ya autorizados, sin crear cuentas ni ampliar la lista de personas con acceso.

## Documentos

Los datos de formularios se mantienen �nicamente en memoria React; no se env�an a Supabase ni se guardan en localStorage. La sesi�n de autenticaci�n mantiene su persistencia anterior. Cambiar de secci�n elimina el formulario de personal de planta; descargar el documento antes de salir. Los PDF incluyen membrete, responsable, espacio de firma manuscrita, c�digo y numeraci�n de p�ginas. Las narraciones y listados largos contin�an en p�ginas nuevas. Se reutiliza jsPDF de la p�gina actual, que requiere que su script haya cargado.

## Validaci�n

`npm run build`

`npm test -- --watchAll=false --runInBand --runTestsByPath src/components/PersonalPlanta.test.js src/services/documentosPlanta.test.js`

El test antiguo App.test.js pertenece al ejemplo inicial de Create React App y busca "learn react"; no valida esta web.
