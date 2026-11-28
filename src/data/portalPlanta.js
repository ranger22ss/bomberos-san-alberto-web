// Listados definitivos pendientes. Cada elemento: { id: 'identificador-unico', nombre: 'Elemento' }.
export const categoriasEstacion = [
  { id: 'vehiculos', nombre: 'Veh�culos', elementos: [] },
  { id: 'herramientas', nombre: 'Herramientas', elementos: [] },
  { id: 'uniformes', nombre: 'Uniformes', elementos: [] },
  { id: 'equipos', nombre: 'Equipos', elementos: [] },
  { id: 'cafeteria', nombre: 'Cafeter�a', elementos: [] },
  { id: 'extintores', nombre: 'Extintores', elementos: [] },
];

// Base editable; se ajustar� al formato definitivo suministrado por la estaci�n.
export const camposEmergencia = [
  { id: 'fecha', nombre: 'Fecha de la emergencia', tipo: 'date', requerido: true },
  { id: 'horaAviso', nombre: 'Hora del aviso', tipo: 'time', requerido: true },
  { id: 'horaSalida', nombre: 'Hora de salida', tipo: 'time' },
  { id: 'horaLlegada', nombre: 'Hora de llegada', tipo: 'time' },
  { id: 'fechaRegreso', nombre: 'Fecha de regreso', tipo: 'date' },
  { id: 'horaRegreso', nombre: 'Hora de regreso', tipo: 'time' },
  { id: 'tipo', nombre: 'Tipo de emergencia', requerido: true },
  { id: 'municipio', nombre: 'Municipio', requerido: true },
  { id: 'direccion', nombre: 'Direcci�n o ubicaci�n', requerido: true },
  { id: 'unidades', nombre: 'Veh�culos y unidades participantes' },
  { id: 'personal', nombre: 'Personal que atendi�', tipo: 'textarea', requerido: true },
  { id: 'descripcion', nombre: 'Descripci�n de lo ocurrido', tipo: 'textarea', requerido: true },
  { id: 'acciones', nombre: 'Acciones realizadas', tipo: 'textarea', requerido: true },
  { id: 'recursos', nombre: 'Equipos y recursos utilizados', tipo: 'textarea' },
  { id: 'resultado', nombre: 'Resultado y observaciones', tipo: 'textarea', requerido: true },
];
