import React, { useState } from 'react';
import { categoriasEstacion, camposEmergencia } from '../data/portalPlanta';
import { generarDocumentoPlanta } from '../services/documentosPlanta';
import { generarInformeEmergencia } from '../services/informeEmergencias';
import { vehiculosEstacion } from '../data/vehiculosEstacion';
import ChecklistVehiculos, { revisionVehiculoCompleta, seccionesRevisionVehiculo } from './ChecklistVehiculos';
import ChecklistEquipos from './ChecklistEquipos';
import { revisionEquiposCompleta, seccionesRevisionEquipos } from '../services/revisionEquipos';
import Conductores from './Conductores';
import { formatosConductores, estadoInicialConductor, revisionConductorCompleta } from '../services/revisionConductores';
import { generarInformeConductor } from '../services/documentosConductores';

const fechaHoy = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bogota' });

export default function PersonalPlanta() {
  const [vista, setVista] = useState('');
  const [categoria, setCategoria] = useState(categoriasEstacion[0].id);
  const [cabecera, setCabecera] = useState(() => ({ fecha: fechaHoy(), responsable: '', turno: '' }));
  const [respuestas, setRespuestas] = useState({});
  const [emergencia, setEmergencia] = useState({});
  const [observaciones, setObservaciones] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [vehiculoId, setVehiculoId] = useState('');
  const [revisionesVehiculos, setRevisionesVehiculos] = useState({});
  const [revisionesEquipos, setRevisionesEquipos] = useState({});
  const [formatoConductorId, setFormatoConductorId] = useState('');
  const [revisionesConductores, setRevisionesConductores] = useState({});
  const formatoConductor = formatosConductores.find((formato) => formato.id === formatoConductorId);
  const revisionConductor = revisionesConductores[formatoConductorId];
  const conductorListo = revisionConductorCompleta(formatoConductor, revisionConductor);
  const vehiculo = vehiculosEstacion.find((item) => item.id === vehiculoId);
  const revisionVehiculo = revisionesVehiculos[vehiculoId];
  const esChecklistVehiculo = vista === 'checklist' && categoria === 'vehiculos';
  const esChecklistEquipos = vista === 'checklist' && categoria === 'equipos';
  const checklistListo = esChecklistEquipos ? revisionEquiposCompleta(revisionesEquipos) : esChecklistVehiculo
    ? revisionVehiculoCompleta(vehiculo, revisionVehiculo)
    : seleccionCompleta();
  function seleccionCompleta() {
    const seleccion = categoriasEstacion.find((item) => item.id === categoria);
    return seleccion.elementos.length > 0 && seleccion.elementos.every((item) => Boolean(respuestas[`${categoria}:${item.id}`]?.estado));
  }
  const seleccionada = categoriasEstacion.find((item) => item.id === categoria);
  const [cargandoFotos, setCargandoFotos] = useState(false);
  const agregarFotos = async (event) => {
    const archivos = Array.from(event.target.files || []); event.target.value = '';
    setCargandoFotos(true);
    try {
      const fotos = [];
      for (const archivo of archivos) {
        if (!['image/jpeg','image/png','image/webp'].includes(archivo.type) || archivo.size > 15*1024*1024) throw new Error('Usa JPG, PNG o WebP de máximo 15 MB.');
        const datos = await new Promise((resolve,reject) => {
          const reader = new FileReader(); reader.onerror = reject;
          reader.onload = () => {
            const img = new Image(); img.onerror = reject;
            img.onload = () => {
              const canvas = document.createElement('canvas');
              const escala = Math.min(1,1600/Math.max(img.width,img.height));
              canvas.width = Math.round(img.width*escala); canvas.height = Math.round(img.height*escala);
              const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(img,0,0,canvas.width,canvas.height);
              resolve(canvas.toDataURL('image/jpeg',0.85));
            }; img.src = reader.result;
          }; reader.readAsDataURL(archivo);
        }); fotos.push({datos,descripcion:''});
      }
      setEmergencia(prev => ({...prev,fotos:[...(prev.fotos || []),...fotos]}));
      setMensaje('');
    } catch(error) { setMensaje(error.message || 'No se pudieron cargar las fotografías.'); }
    finally { setCargandoFotos(false); }
  };
  const actualizarCabecera = ({ target }) => setCabecera((prev) => ({ ...prev, [target.name]: target.value }));
  const responder = (id, campo, valor) => setRespuestas((prev) => ({ ...prev, [id]: { ...prev[id], [campo]: valor } }));
  const descargar = async (event) => {
    event.preventDefault();
    setMensaje('');
    if (vista === 'checklist' && !checklistListo) {
      setMensaje('Completa la verificación de todos los elementos.');
      return;
    }
    if (vista === 'conductores' && !conductorListo) { setMensaje('Completa los datos y estados del formato de conductores. Si hay novedades, registra las observaciones.'); return; }
    setOcupado(true);
    try {
      if (vista === 'conductores') {
        const codigo = await generarInformeConductor(formatoConductor, cabecera, revisionConductor);
        setMensaje(`PDF generado. Código: ${codigo}`); return;
      }
      const secciones = esChecklistEquipos ? seccionesRevisionEquipos(revisionesEquipos) : esChecklistVehiculo
        ? seccionesRevisionVehiculo(vehiculo, revisionVehiculo)
        : vista === 'checklist' ? [{ titulo: seleccionada.nombre, filas: seleccionada.elementos.map((item) => {
          const respuesta = respuestas[`${categoria}:${item.id}`];
          return [item.nombre, `${respuesta.estado}. Observaciones: ${respuesta.observacion || 'Sin observaciones'}`];
        }) }, { titulo: 'Observaciones generales', filas: [['Observaciones', observaciones || 'Sin observaciones']] }]
        : [{ titulo: 'Información de la atención', filas: camposEmergencia.map((campo) => [campo.nombre, emergencia[campo.id] || 'No registrado']) }];
      const codigo = vista === 'emergencias'
        ? await generarInformeEmergencia(cabecera, emergencia)
        : await generarDocumentoPlanta({ titulo: esChecklistEquipos ? 'Checklist de equipos - revisión básica' : esChecklistVehiculo ? `Check list: ${vehiculo.nombre}` : `Check list estación: ${seleccionada.nombre}`, cabecera, secciones });
      setMensaje(`PDF generado. Código: ${codigo}`);
    } catch (error) {
      setMensaje('No fue posible descargar el PDF. Revisa tu conexión y vuelve a intentarlo.');
    } finally { setOcupado(false); }
  };

  return <div className="planta-panel">
    <h2>Personal de planta</h2>
    <div className="portal-opciones">
      <button type="button" aria-pressed={vista === 'checklist'} onClick={() => { setVista('checklist'); setMensaje(''); }}>Check list estación</button>
      <button type="button" aria-pressed={vista === 'emergencias'} onClick={() => { setVista('emergencias'); setMensaje(''); }}>Informe de emergencias</button>
      <button type="button" aria-pressed={vista === 'conductores'} onClick={() => { setVista('conductores'); setMensaje(''); }}>Conductores</button>
    </div>
    {!vista && <p>Selecciona el documento que vas a diligenciar.</p>}
    {vista && <form className="gestion-formulario" onSubmit={descargar} onInvalidCapture={(event) => { const detalle = event.target.closest('details'); if (detalle) detalle.open = true; }}>
      <section><h3>Datos del responsable</h3><div className="gestion-grid">
        <label><span>Fecha del documento</span><input type="date" name="fecha" value={cabecera.fecha} onChange={actualizarCabecera} required /></label>
        <label><span>Nombre y grado del responsable</span><input name="responsable" value={cabecera.responsable} onChange={actualizarCabecera} required maxLength={160} /></label>
        <label><span>Turno o guardia</span><input name="turno" value={cabecera.turno} onChange={actualizarCabecera} maxLength={120} /></label>
      </div></section>
      {vista === 'conductores' ? <Conductores formatoId={formatoConductorId} turno={cabecera.turno} datos={revisionConductor}
        onFormato={(id) => { setFormatoConductorId(id); setRevisionesConductores((prev) => ({ ...prev, [id]: prev[id] || estadoInicialConductor() })); setMensaje(''); }}
        onCambiar={(revision) => { setRevisionesConductores((prev) => ({ ...prev, [formatoConductorId]: revision })); setMensaje(''); }}
      /> : vista === 'checklist' ? <section>
        <h3>Verificación de la estación</h3>
        <div className="portal-opciones categorias">{categoriasEstacion.map((item) => <button type="button" key={item.id} aria-pressed={categoria === item.id} onClick={() => { setCategoria(item.id); setMensaje(''); }}>{item.nombre}</button>)}</div>
        <h3>{seleccionada.nombre}</h3>
        {categoria === 'vehiculos' ? <ChecklistVehiculos
          vehiculos={vehiculosEstacion} seleccionado={vehiculoId}
          onSeleccionar={(id) => { setVehiculoId(id); setMensaje(''); }}
          revision={revisionVehiculo}
          onCambiar={(revision) => { setRevisionesVehiculos((prev) => ({ ...prev, [vehiculoId]: revision })); setMensaje(''); }}
        /> : categoria === 'equipos' ? <ChecklistEquipos revisiones={revisionesEquipos} onCambiar={(revisiones) => { setRevisionesEquipos(revisiones); setMensaje(''); }} /> : <>
        {!seleccionada.elementos.length && <p role="status">Listado pendiente de configuración. La descarga se habilitará cuando se incorporen los elementos definitivos.</p>}
        {seleccionada.elementos.map((item) => {
          const id = `${categoria}:${item.id}`;
          return <fieldset className="planta-elemento" key={id}><legend>{item.nombre}</legend><div className="gestion-grid">
            <label><span>Resultado de la verificación</span><select required value={respuestas[id]?.estado || ''} onChange={(event) => responder(id, 'estado', event.target.value)}>
              <option value="">Selecciona un resultado</option>{['Conforme', 'No conforme', 'No aplica'].map((estado) => <option key={estado}>{estado}</option>)}
            </select></label>
            <label><span>Observaciones del elemento</span><textarea value={respuestas[id]?.observacion || ''} onChange={(event) => responder(id, 'observacion', event.target.value)} maxLength={3000} /></label>
          </div></fieldset>;
        })}
        <div className="gestion-grid"><label className="gestion-columna-completa"><span>Observaciones generales</span><textarea value={observaciones} onChange={(event) => setObservaciones(event.target.value)} maxLength={10000} /></label></div>
        </>}
      </section> : <section><h3>Información de la emergencia</h3><div className="gestion-grid">{camposEmergencia.map((campo) => <label key={campo.id} className={campo.tipo === 'textarea' ? 'gestion-columna-completa' : ''}>
        <span>{campo.nombre}{campo.requerido ? ' *' : ''}</span>
        {campo.tipo === 'textarea' ? <textarea required={campo.requerido} value={emergencia[campo.id] || ''} maxLength={10000} onChange={(event) => setEmergencia((prev) => ({ ...prev, [campo.id]: event.target.value }))} />
          : <input type={campo.tipo || 'text'} required={campo.requerido} maxLength={500} value={emergencia[campo.id] || ''} onChange={(event) => setEmergencia((prev) => ({ ...prev, [campo.id]: event.target.value }))} />}
      </label>)}</div>
<h4>Evidencias fotográficas y constancia de recepción</h4>
<p>Adjunta fotos de la intervención o del soporte de recepción. Descarga el PDF antes de salir.</p>
<input type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={cargandoFotos} onChange={agregarFotos} aria-label="Agregar evidencias" />
{cargandoFotos && <p role="status">Procesando imágenes…</p>}
{(emergencia.fotos || []).map((foto,i) => <fieldset key={i}><legend>Evidencia {i+1}</legend><img src={foto.datos} alt={`Evidencia ${i+1}`} style={{maxWidth:'100%',maxHeight:220}} /><label>Descripción, fecha y lugar<input required maxLength={500} value={foto.descripcion} onChange={event => setEmergencia(prev => ({...prev,fotos:prev.fotos.map((f,j) => i===j ? {...f,descripcion:event.target.value}:f)}))} /></label><button type="button" onClick={() => setEmergencia(prev => ({...prev,fotos:prev.fotos.filter((_,j) => i!==j)}))}>Quitar evidencia</button></fieldset>)}
</section>}
      <section><div className="gestion-botones"><button type="submit" disabled={ocupado || cargandoFotos || (vista === 'checklist' && !checklistListo) || (vista === 'conductores' && !conductorListo)}>{ocupado ? 'Generando PDF…' : 'Descargar PDF'}</button></div>
        {mensaje && <p role="status" className="gestion-alerta">{mensaje}</p>}
      </section>
    </form>}
  </div>;
}
