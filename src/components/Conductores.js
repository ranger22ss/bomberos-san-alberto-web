import React from 'react';
import exterior from '../assets/conductores-exterior.jpeg';
import { nivelesCombustible, formatosConductores, estadoInicialConductor, filasVaciasExterior, filasVaciasConclusiones } from '../services/revisionConductores';

export default function Conductores({ formatoId, onFormato, datos, onCambiar, turno = '' }) {
  const formato = formatosConductores.find((item) => item.id === formatoId);
  const revision = datos || estadoInicialConductor();
  const actualizar = (grupo, id, valor) => onCambiar({ ...revision, [grupo]: { ...revision[grupo], [id]: valor } });
  const campo = (item, grupo = 'campos') => <label key={item.id}><span>{item.label}{item.requerido ? ' *' : ''}</span>{item.tipo === 'siNo'
    ? <select aria-label={`${item.label} (${grupo === 'documentos' ? 'documentación' : item.id === 'tanqueoEntrega' ? 'entrega de turno' : 'entrega esporádica'})`} value={revision[grupo]?.[item.id] || ''} required={grupo === 'documentos' || item.requerido} onChange={(event) => actualizar(grupo, item.id, event.target.value)}><option value="">Selecciona</option><option value="SI">Sí</option><option value="NO">No</option>{grupo === 'documentos' && <option value="NA">No aplica</option>}</select>
    : <input type={item.tipo === 'time' ? 'time' : 'text'} maxLength={300} value={revision[grupo]?.[item.id] || ''} required={item.requerido} onChange={(event) => actualizar(grupo, item.id, event.target.value)} />}</label>;
  const cambiarFila = (grupo, indice, clave, valor) => {
    const filas = [...(revision[grupo] || (grupo === 'conclusiones' ? filasVaciasConclusiones() : filasVaciasExterior()))];
    filas[indice] = { ...filas[indice], [clave]: valor }; onCambiar({ ...revision, [grupo]: filas });
  };
  const marcar = (event) => {
    if (!formato?.exterior) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const numero = Math.max(0, ...(revision.marcas || []).map((marca) => marca.numero)) + 1;
    const marca = { numero, x: event.detail === 0 ? 0.5 : Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)), y: event.detail === 0 ? 0.5 : Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)) };
    const filas = [...(revision.observacionesExterior || filasVaciasExterior())];
    let indice = filas.findIndex((fila) => !fila.item && !fila.observacion && !fila.turno);
    if (indice < 0) { indice = filas.length; filas.push({ item: '', turno: '', observacion: '' }); }
    filas[indice] = { ...filas[indice], item: String(numero), turno };
    onCambiar({ ...revision, marcas: [...(revision.marcas || []), marca], observacionesExterior: filas });
  };
  return <section className="conductores-panel">
    <h3>Conductores</h3><p>Selecciona el formato y diligencia la inspección correspondiente. La fecha y el responsable son los indicados arriba.</p>
    <div className="gestion-grid"><label><span>Formato de inspección</span><select value={formatoId} required onChange={(event) => onFormato(event.target.value)}><option value="">Selecciona un formato</option>{formatosConductores.map((item) => <option key={item.id} value={item.id}>{item.nombre}</option>)}</select></label></div>
    {formato && <>
      <div className="conductor-formato-titulo"><h4>{formato.titulo}</h4><p>{formato.codigo} · {formato.version} · {formato.fechaAprobacion}</p></div>
      {formato.operacion && <h4>{formato.operacion}</h4>}
      <div className="gestion-grid">{(formato.id === 'maquina' ? formato.campos.slice(0, 6) : formato.campos).map((item) => campo(item))}</div>
      {formato.entregaEsporadica && <><h4>{formato.entregaEsporadica}</h4><div className="gestion-grid">{formato.campos.slice(6).map((item) => campo(item))}</div></>}
      {formato.documentos.length > 0 && <><h4>DOCUMENTACIÓN DE LA MÁQUINA</h4><div className="gestion-grid">{formato.documentos.map((item) => campo(item, 'documentos'))}</div></>}
      <fieldset className="conductor-seccion"><legend>Comando - Nivel de combustible</legend>
<div className="gestion-grid"><label><span>Vehículo revisado *</span><select required value={revision.vehiculoCombustible || ''} onChange={(event) => onCambiar({ ...revision, vehiculoCombustible: event.target.value })}><option value="">Selecciona el vehículo</option>{['Móvil 01 - Despliegue rápido', 'Móvil 02 - Carrotanque', 'Móvil 03 - Máquina extintora', 'Móvil 04 - Camioneta de estacas', 'Móvil 05 - Camioneta de estacas'].map((nombre) => <option key={nombre}>{nombre}</option>)}</select></label></div>
{nivelesCombustible.map((nivel) => <label key={nivel} style={{ display: 'inline-block', marginRight: 20 }}><input type="radio" name="nivel-combustible" required checked={revision.nivelCombustible === nivel} onChange={() => onCambiar({ ...revision, nivelCombustible: nivel })} /> {nivel}</label>)}
</fieldset>
<p className="conductor-convenciones">C: Cumple · NC: No cumple{formato.permiteNA ? ' · No aplica: se subraya el elemento en el PDF.' : ''}</p>
      {formato.secciones.map((seccion) => <fieldset className="conductor-seccion" key={seccion.origen}><legend>{seccion.titulo}</legend><div className="conductor-tabla-scroll"><table className="conductor-tabla"><thead><tr><th scope="col">Elementos de operación</th><th scope="col">Estado</th></tr></thead><tbody>{seccion.items.map((item) => <tr key={item.id}><th scope="row">{item.label}</th><td><select required aria-label={`Estado ${item.numero}: ${item.label}`} value={revision.estados?.[item.id] || ''} onChange={(event) => actualizar('estados', item.id, event.target.value)}><option value="">Selecciona</option><option value="C">C - Cumple</option><option value="NC">NC - No cumple</option>{formato.permiteNA && <option value="NA">No aplica</option>}</select></td></tr>)}</tbody></table></div></fieldset>)}
      <div className="gestion-grid"><label className="gestion-columna-completa"><span>Observaciones{Object.values(revision.estados || {}).includes('NC') || Object.values(revision.documentos || {}).includes('NO') ? ' y conclusión de la novedad *' : ''}</span><textarea maxLength={10000} value={revision.observaciones || ''} required={Object.values(revision.estados || {}).includes('NC') || Object.values(revision.documentos || {}).includes('NO')} onChange={(event) => onCambiar({ ...revision, observaciones: event.target.value })} /></label></div>
      {formato.id === 'maquina' && <div className="gestion-grid"><label className="gestion-columna-completa"><span>Órdenes de servicio que aplican</span><textarea maxLength={5000} value={revision.ordenes || ''} onChange={(event) => onCambiar({ ...revision, ordenes: event.target.value })} /></label></div>}
      <h4>Firmas y seguimiento</h4><p>El PDF conserva los espacios para las firmas del conductor, del inspector SST y los responsables indicados en el formato.</p><div className="gestion-grid">{formato.cierre.map((item) => campo(item, 'cierre'))}</div>
      {formato.notas.map((nota, indice) => <p className="conductor-nota" key={indice}>{nota}</p>)}
      {formato.exterior && <>
        <h4>EXTERIOR</h4><p>Puedes marcar una novedad sobre el esquema y describirla con el mismo número en la tabla. También puedes diligenciar la tabla sin marcar el esquema.</p>
        <button type="button" aria-label="Marcar novedad en el exterior de la máquina" className="conductor-exterior" onClick={marcar}><img src={exterior} alt="Esquema exterior de la máquina extintora incluido en el formato original" draggable="false" />{(revision.marcas || []).map((marca) => <span key={marca.numero} className="conductor-marca" style={{ left: `${marca.x * 100}%`, top: `${marca.y * 100}%` }}>{marca.numero}</span>)}</button>
        {(revision.marcas || []).length > 0 && <div className="portal-opciones">{revision.marcas.map((marca) => <button type="button" key={marca.numero} onClick={() => onCambiar({ ...revision, marcas: revision.marcas.filter((item) => item.numero !== marca.numero) })}>Quitar marca {marca.numero}</button>)}</div>}
        <h4>Observaciones del exterior</h4><div className="conductor-tabla-scroll"><table className="conductor-tabla"><thead><tr><th>Ítem</th><th>Turno</th><th>Observaciones</th></tr></thead><tbody>{(revision.observacionesExterior || filasVaciasExterior()).map((fila, indice) => <tr key={indice}><td><input aria-label={`Ítem exterior ${indice + 1}`} maxLength={40} value={fila.item} onChange={(event) => cambiarFila('observacionesExterior', indice, 'item', event.target.value)} /></td><td><input aria-label={`Turno exterior ${indice + 1}`} maxLength={100} value={fila.turno} onChange={(event) => cambiarFila('observacionesExterior', indice, 'turno', event.target.value)} /></td><td><textarea aria-label={`Observación exterior ${indice + 1}`} maxLength={3000} value={fila.observacion} onChange={(event) => cambiarFila('observacionesExterior', indice, 'observacion', event.target.value)} /></td></tr>)}</tbody></table></div>
        <div className="portal-opciones"><button type="button" onClick={() => onCambiar({ ...revision, observacionesExterior: [...revision.observacionesExterior, { item: '', turno: '', observacion: '' }] })}>Agregar observación</button></div>
        <h4>Conclusiones del jefe de operaciones</h4><div className="conductor-tabla-scroll"><table className="conductor-tabla"><thead><tr><th>Ítem</th><th>Conclusiones del jefe de operaciones</th></tr></thead><tbody>{(revision.conclusiones || filasVaciasConclusiones()).map((fila, indice) => <tr key={indice}><td><input aria-label={`Ítem conclusión ${indice + 1}`} maxLength={40} value={fila.item} onChange={(event) => cambiarFila('conclusiones', indice, 'item', event.target.value)} /></td><td><textarea aria-label={`Conclusión del jefe de operaciones ${indice + 1}`} maxLength={3000} value={fila.conclusion} onChange={(event) => cambiarFila('conclusiones', indice, 'conclusion', event.target.value)} /></td></tr>)}</tbody></table></div>
        <div className="portal-opciones"><button type="button" onClick={() => onCambiar({ ...revision, conclusiones: [...revision.conclusiones, { item: '', conclusion: '' }] })}>Agregar conclusión</button></div>
      </>}
    </>}
  </section>;
}
