import React from 'react';
import { equiposEstacion } from '../data/equiposEstacion';
import { equipoCompleto, estadosRevision, resultadoEquipo } from '../services/revisionEquipos';

export default function ChecklistEquipos({ revisiones, onCambiar }) {
  const actualizar = (id, revision) => onCambiar({ ...revisiones, [id]: revision });
  const terminados = equiposEstacion.filter((equipo) => equipoCompleto(equipo, revisiones[equipo.id])).length;
  return <div className="checklist-equipos">
    <div className="checklist-intro"><strong>Revisión básica del personal de guardia</strong><p>Revisa el exterior con el equipo apagado y frío. Observa las piezas y fijaciones; no desarmes ni hagas ajustes técnicos. Si encuentras daños o fugas, suspende la prueba y reporta al responsable. Las pruebas de funcionamiento solo las realiza personal capacitado siguiendo el manual, con EPP y condiciones seguras.</p><p>Marca “No verificado” cuando no puedas comprobar un punto. “No aplica” requiere una explicación y solo aparece en las partes que dependen del modelo.</p></div>
    <p className="checklist-progreso" role="status">{terminados} de {equiposEstacion.length} equipos registrados. Se descargan juntos en un solo PDF.</p>
    {equiposEstacion.map((equipo, indice) => {
      const revision = revisiones[equipo.id] || {};
      const cambiarPunto = (id, campo, valor) => actualizar(equipo.id, { ...revision, puntos: { ...revision.puntos, [id]: { ...revision.puntos?.[id], [campo]: valor } } });
      return <details className="equipo-tarjeta" key={equipo.id} open>
        <summary><span>{indice + 1}. {equipo.nombre}</span><small>{resultadoEquipo(equipo, revision)}</small></summary>
        <div className="equipo-contenido"><p><strong>Cantidad: 1</strong>{equipo.ubicacion ? ` · ${equipo.ubicacion}` : ''}</p><p className="equipo-indicacion">{equipo.indicacion}</p>
          <div className="gestion-grid"><label><span>Registro de {equipo.nombre}</span><select required value={revision.disponibilidad || ''} onChange={(event) => {
            const disponibilidad = event.target.value;
            actualizar(equipo.id, disponibilidad === 'revisado' ? { ...revision, disponibilidad } : { disponibilidad, puntos: {}, motivo: '', observaciones: '' });
          }}><option value="">Selecciona una opción</option><option value="revisado">Disponible para realizar la revisión</option><option value="no-disponible">No disponible para revisión</option><option value="fuera-servicio">Fuera de servicio reportado</option></select></label></div>
          {['no-disponible', 'fuera-servicio'].includes(revision.disponibilidad) && <div className="gestion-grid"><label className="gestion-columna-completa"><span>Motivo o novedad de {equipo.nombre}</span><textarea required maxLength={3000} value={revision.motivo || ''} onChange={(event) => actualizar(equipo.id, { ...revision, motivo: event.target.value })} /></label></div>}
          <fieldset className="equipo-puntos" disabled={revision.disponibilidad !== 'revisado'}><legend>Partes y funcionamiento básico</legend>
            {equipo.puntos.map((punto) => {
              const respuesta = revision.puntos?.[punto.id] || {};
              return <div className="equipo-punto" key={punto.id}><p>{punto.nombre}</p><div className="gestion-grid">
                <label><span>Resultado</span><select aria-label={`${equipo.nombre}: ${punto.nombre}`} required value={respuesta.estado || ''} onChange={(event) => cambiarPunto(punto.id, 'estado', event.target.value)}><option value="">Selecciona un resultado</option>{[...estadosRevision, ...(punto.opcional ? ['No aplica'] : [])].map((estado) => <option key={estado}>{estado}</option>)}</select></label>
                <label><span>Observaciones{respuesta.estado && respuesta.estado !== 'Correcto' ? ' (obligatorias)' : ''}</span><textarea aria-label={`${equipo.nombre}: observaciones sobre ${punto.nombre}`} required={Boolean(respuesta.estado && respuesta.estado !== 'Correcto')} maxLength={3000} value={respuesta.observaciones || ''} onChange={(event) => cambiarPunto(punto.id, 'observaciones', event.target.value)} /></label>
              </div></div>;
            })}
            <div className="gestion-grid"><label className="gestion-columna-completa"><span>Observaciones generales de {equipo.nombre}</span><textarea maxLength={5000} value={revision.observaciones || ''} onChange={(event) => actualizar(equipo.id, { ...revision, observaciones: event.target.value })} /></label></div>
          </fieldset>
        </div>
      </details>;
    })}
  </div>;
}
