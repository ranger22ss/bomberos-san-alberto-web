import React from 'react';

export function revisionVehiculoCompleta(vehiculo, revision) {
  if (!vehiculo || !revision) return false;
  if (revision.presencia === 'no') return true;
  const elementos = vehiculo.grupos.flatMap((grupo) => grupo.elementos);
  return revision.presencia === 'si' && elementos.length > 0
    && elementos.every((elemento) => ['Correcto', 'No correcto'].includes(revision.elementos?.[elemento.id]?.estado));
}

export function seccionesRevisionVehiculo(vehiculo, revision) {
  if (!revisionVehiculoCompleta(vehiculo, revision)) throw new Error('La revisión del vehículo está incompleta.');
  const identificacion = [['Vehículo', vehiculo.nombre], ['Placa / identificación', vehiculo.placa || 'No registrada'], ['Presencia en la institución', revision.presencia === 'si' ? 'El vehículo sí se encuentra en la institución' : 'El vehículo no se encuentra en la institución']];
  if (revision.presencia === 'no') return [
    { titulo: 'Identificación y disponibilidad', filas: identificacion },
    { titulo: 'Constancia de no revisión', filas: [['Estado de la revisión', 'No se realizó la verificación de los elementos porque el vehículo no se encuentra en la institución. No se emite valoración sobre su estado.']] },
  ];
  return [
    { titulo: 'Identificación y disponibilidad', filas: identificacion },
    ...vehiculo.grupos.map((grupo) => ({ titulo: grupo.nombre, filas: grupo.elementos.map((elemento) => {
      const respuesta = revision.elementos[elemento.id];
      return [`${elemento.numero || ''}. ${elemento.nombre} (cantidad esperada: ${elemento.cantidad})`, `${respuesta.estado}. Observaciones: ${respuesta.observaciones?.trim() || 'Sin observaciones registradas'}`];
    }) })),
    { titulo: 'Observaciones generales', filas: [['Observaciones', revision.observaciones?.trim() || 'Sin observaciones registradas']] },
  ];
}

// Sin formulario propio: los datos del responsable y la descarga pertenecen al portal.
export default function ChecklistVehiculos({ vehiculos, seleccionado, onSeleccionar, revision = {}, onCambiar }) {
  const vehiculo = vehiculos.find((item) => item.id === seleccionado);
  const cambiarPresencia = (presencia) => {
    // Si se declara ausente, se descartan resultados anteriores para que el PDF
    // nunca presente como realizada una revisión que quedó inhabilitada.
    onCambiar(presencia === 'no' ? { presencia, elementos: {}, observaciones: '' } : { ...revision, presencia });
  };
  const cambiarElemento = (id, campo, valor) => onCambiar({ ...revision, elementos: { ...revision.elementos, [id]: { ...revision.elementos?.[id], [campo]: valor } } });
  return <div className="checklist-vehiculos">
    <div className="gestion-grid"><label><span>Vehículo a verificar</span><select required value={seleccionado} onChange={(event) => onSeleccionar(event.target.value)}>
      <option value="">Selecciona un vehículo</option>{vehiculos.map((item) => <option key={item.id} value={item.id}>{item.nombre}{item.placa ? ` - ${item.placa}` : ''}</option>)}
    </select></label></div>
    {!vehiculos.length && <p role="status">Los listados de los tres vehículos están pendientes de transcripción.</p>}
    {vehiculo && <>
      <fieldset className="planta-elemento"><legend>Disponibilidad de {vehiculo.nombre}</legend>
        <label><input type="radio" name="presencia-vehiculo" required value="si" checked={revision.presencia === 'si'} onChange={() => cambiarPresencia('si')} /> El vehículo sí se encuentra en la institución</label>
        <br />
        <label><input type="radio" name="presencia-vehiculo" required value="no" checked={revision.presencia === 'no'} onChange={() => cambiarPresencia('no')} /> El vehículo no se encuentra en la institución</label>
      </fieldset>
      {revision.presencia !== 'si' && <p role="status">{revision.presencia === 'no' ? 'Revisión inhabilitada: el vehículo no está en la institución. El PDF dejará constancia de que no fue revisado.' : 'Indica si el vehículo se encuentra en la institución para habilitar su revisión.'}</p>}
      <fieldset className="planta-elemento" disabled={revision.presencia !== 'si'}>
        <legend>Revisión del vehículo</legend>
        {vehiculo.grupos.map((grupo) => <div key={grupo.id}><h4>{grupo.nombre}</h4>{grupo.elementos.map((elemento) => <fieldset className="planta-elemento" key={elemento.id}>
          <legend>{elemento.numero}. {elemento.nombre}</legend><p>Cantidad esperada: <strong>{elemento.cantidad}</strong></p><div className="gestion-grid">
            <label><span>Resultado de {elemento.nombre}</span><select required value={revision.elementos?.[elemento.id]?.estado || ''} onChange={(event) => cambiarElemento(elemento.id, 'estado', event.target.value)}>
              <option value="">Selecciona un resultado</option><option>Correcto</option><option>No correcto</option>
            </select></label>
            <label><span>Observaciones de {elemento.nombre}</span><textarea maxLength={3000} value={revision.elementos?.[elemento.id]?.observaciones || ''} onChange={(event) => cambiarElemento(elemento.id, 'observaciones', event.target.value)} /></label>
          </div></fieldset>)}</div>)}
        <div className="gestion-grid"><label className="gestion-columna-completa"><span>Observaciones generales del vehículo</span><textarea maxLength={10000} value={revision.observaciones || ''} onChange={(event) => onCambiar({ ...revision, observaciones: event.target.value })} /></label></div>
      </fieldset>
    </>}
  </div>;
}
