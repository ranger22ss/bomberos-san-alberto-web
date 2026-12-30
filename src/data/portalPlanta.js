// Listados definitivos pendientes. Cada elemento: { id: 'identificador-unico', nombre: 'Elemento' }.
export const categoriasEstacion = [
  { id: 'vehiculos', nombre: 'Vehículos', elementos: [] },
  { id: 'herramientas', nombre: 'Herramientas', elementos: [] },
  { id: 'uniformes', nombre: 'Uniformes', elementos: [{"id":"uniformes-1","nombre":"5 trajes vehiculares"},{"id":"uniformes-2","nombre":"1 pantalón vehicular"},{"id":"uniformes-3","nombre":"4 uniformes estructurales"},{"id":"uniformes-4","nombre":"8 trajes forestales"},{"id":"uniformes-5","nombre":"5 trajes de abejas (nota del inventario: 3 en buen estado, 2 en mal estado y 2 antiguos; cantidades por conciliar)"},{"id":"uniformes-6","nombre":"5 cascos vehiculares"},{"id":"uniformes-7","nombre":"6 cascos estructurales"},{"id":"uniformes-8","nombre":"5 cascos blancos"},{"id":"uniformes-9","nombre":"13 cascos amarillos"},{"id":"uniformes-10","nombre":"13 pantalones forestales"},{"id":"uniformes-11","nombre":"12 chaquetones forestales"},{"id":"uniformes-12","nombre":"6 pantalones diarios"},{"id":"uniformes-13","nombre":"11 guerreras"},{"id":"uniformes-14","nombre":"3 camisillas azules"},{"id":"uniformes-15","nombre":"1 camisola blanca"},{"id":"uniformes-16","nombre":"3 pantalones de gala"},{"id":"uniformes-17","nombre":"2 camisas de gala"},{"id":"uniformes-18","nombre":"12 gorras"},{"id":"uniformes-19","nombre":"10 riatas"},{"id":"uniformes-20","nombre":"1 correa de gala"},{"id":"uniformes-21","nombre":"6 correas forestales"},{"id":"uniformes-22","nombre":"1 monja blanca"},{"id":"uniformes-23","nombre":"5 monjas Veridian"},{"id":"uniformes-24","nombre":"5 linternas"},{"id":"uniformes-25","nombre":"24 tapabocas N95"},{"id":"uniformes-26","nombre":"4 gafas tácticas"},{"id":"uniformes-27","nombre":"1 monogafas"},{"id":"uniformes-28","nombre":"1 paquete de esponjillas para filtro BLS"},{"id":"uniformes-29","nombre":"9 pares de guantes"},{"id":"uniformes-30","nombre":"5 cascos forestales"},{"id":"uniformes-31","nombre":"10 máscaras forestales VFT"},{"id":"uniformes-32","nombre":"8 respiradores y purificadores de aire"},{"id":"uniformes-33","nombre":"3 protectores de oídos"}] },
  { id: 'equipos', nombre: 'Equipos', elementos: [] },
  { id: 'cafeteria', nombre: 'Cafetería', elementos: [{"id":"cafeteria-1","nombre":"3 botellones"},{"id":"cafeteria-2","nombre":"2 cajas de aromática: manzanilla, albahaca o Jamaica"},{"id":"cafeteria-3","nombre":"1 tarro de café"},{"id":"cafeteria-4","nombre":"1 kilo de azúcar"},{"id":"cafeteria-5","nombre":"2 paquetes de vasitos"},{"id":"cafeteria-6","nombre":"1 paquete de pitillos pequeños"}] },
  { id: 'extintores', nombre: 'Extintores', elementos: [] },
];

// Base editable; se ajustará al formato definitivo suministrado por la estación.
export const camposEmergencia = [
{"id":"consecutivo","nombre":"Número consecutivo institucional","tipo":"textarea","requerido":true},
{"id":"solicitante","nombre":"Persona o entidad solicitante","tipo":"textarea","requerido":true},
{"id":"medioSolicitud","nombre":"Medio y referencia de la solicitud","tipo":"textarea","requerido":false},
{"id":"jurisdiccion","nombre":"Jurisdicción","tipo":"textarea","requerido":true},
{"id":"kilometraje","nombre":"Kilometraje por vehículo: salida, regreso y recorrido","tipo":"textarea","requerido":false},
{"id":"combustible","nombre":"Consumo por vehículo: cantidad, unidad y soporte o método de estimación","tipo":"textarea","requerido":false},
{"id":"materiales","nombre":"Materiales consumidos: cantidades y unidades","tipo":"textarea","requerido":false},
{"id":"duracion","nombre":"Duración del servicio en horas y minutos","tipo":"textarea","requerido":false},
{"id":"urgencia","nombre":"Justificación de la necesidad y urgencia","tipo":"textarea","requerido":true},
{"id":"jefeTurno","nombre":"Nombre, grado e identificación del jefe de turno","tipo":"textarea","requerido":true},
{"id":"constancia","nombre":"Constancia de recepción: autoridad, nombre, cargo, fecha y radicado; o motivo por el que no corresponde","tipo":"textarea","requerido":false},
  { id: 'fecha', nombre: 'Fecha de recepción de la emergencia', tipo: 'date', requerido: true },
  { id: 'horaAviso', nombre: 'Hora de recepción de la emergencia', tipo: 'time', requerido: true },
  { id: 'horaSalida', nombre: 'Hora de salida', tipo: 'time' },
  { id: 'horaLlegada', nombre: 'Hora de llegada', tipo: 'time' },
  { id: 'fechaRegreso', nombre: 'Fecha de regreso', tipo: 'date' },
  { id: 'horaRegreso', nombre: 'Hora de regreso', tipo: 'time' },
  { id: 'tipo', nombre: 'Tipo de emergencia', requerido: true },
  { id: 'municipio', nombre: 'Municipio', requerido: true },
  { id: 'direccion', nombre: 'Dirección o ubicación', requerido: true },
  { id: 'unidades', nombre: 'Vehículos y unidades participantes' },
  { id: 'personal', nombre: 'Personal que atendió', tipo: 'textarea', requerido: true },
  { id: 'descripcion', nombre: 'Descripción de lo ocurrido', tipo: 'textarea', requerido: true },
  { id: 'acciones', nombre: 'Acciones realizadas', tipo: 'textarea', requerido: true },
  { id: 'recursos', nombre: 'Equipos y recursos utilizados', tipo: 'textarea' },
  { id: 'resultado', nombre: 'Resultado y observaciones', tipo: 'textarea', requerido: true },
];
