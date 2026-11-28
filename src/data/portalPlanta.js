// Listados definitivos pendientes. Cada elemento: { id: 'identificador-unico', nombre: 'Elemento' }.
export const categoriasEstacion = [
  { id: 'vehiculos', nombre: 'Vehículos', elementos: [] },
  { id: 'herramientas', nombre: 'Herramientas', elementos: [] },
  { id: 'uniformes', nombre: 'Uniformes', elementos: [] },
  { id: 'equipos', nombre: 'Equipos', elementos: [] },
  { id: 'cafeteria', nombre: 'Cafetería', elementos: [] },
  { id: 'extintores', nombre: 'Extintores', elementos: [] },
];

// Base editable; se ajustará al formato definitivo suministrado por la estación.
export const camposEmergencia = [
  { id: 'fecha', nombre: 'Fecha de la emergencia', tipo: 'date', requerido: true },
  { id: 'horaAviso', nombre: 'Hora del aviso', tipo: 'time', requerido: true },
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
