import { cargarLogo, crearCodigo, obtenerJsPDF } from './documentosInternos';

const AZUL = [11, 39, 67];
const ROJO = [181, 40, 40];
const TEXTO = [38, 50, 65];
const GRIS = [91, 108, 125];
const limpiar = (valor) => String(valor || '').trim();
const dato = (valor) => limpiar(valor) || 'No registrado';
const fechaLarga = (valor) => /^\d{4}-\d{2}-\d{2}$/.test(valor || '')
  ? new Date(`${valor}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
  : dato(valor);
const cerrarFrase = (valor) => /[.!?]$/.test(valor) ? valor : `${valor}.`;

// Redacción determinista: organiza los datos suministrados sin inferir causas,
// víctimas, tiempos de respuesta, daños o resultados que no se hayan registrado.
export function construirContenidoEmergencia(cabecera, emergencia) {
  const e = Object.fromEntries(Object.entries(emergencia).map(([clave, valor]) => [clave, limpiar(valor)]));
  const ubicacion = [e.direccion, e.municipio].filter(Boolean).join(', ');
  const resumen = [
    e.fecha ? `El ${fechaLarga(e.fecha)}` : 'En la fecha no registrada',
    e.horaAviso ? `, a las ${e.horaAviso},` : ',',
    ` se recibió un aviso correspondiente a ${e.tipo || 'una emergencia de tipo no registrado'}`,
    ubicacion ? ` en ${ubicacion}` : '',
    '. El presente informe reúne la información de la atención consignada por ',
    dato(cabecera.responsable),
    cabecera.turno ? `, correspondiente al turno o guardia ${limpiar(cabecera.turno)}` : '',
    '.',
  ].join('');
  return {
    resumen,
    secciones: [
{ titulo: "Número consecutivo institucional", parrafos: [dato(e.consecutivo)] },
{ titulo: "Persona o entidad solicitante", parrafos: [dato(e.solicitante)] },
{ titulo: "Medio y referencia de la solicitud", parrafos: [dato(e.medioSolicitud)] },
{ titulo: "Jurisdicción", parrafos: [dato(e.jurisdiccion)] },
{ titulo: "Kilometraje por vehículo: salida, regreso y recorrido", parrafos: [dato(e.kilometraje)] },
{ titulo: "Consumo por vehículo: cantidad, unidad y soporte o método de estimación", parrafos: [dato(e.combustible)] },
{ titulo: "Materiales consumidos: cantidades y unidades", parrafos: [dato(e.materiales)] },
{ titulo: "Duración del servicio en horas y minutos", parrafos: [dato(e.duracion)] },
{ titulo: "Justificación de la necesidad y urgencia", parrafos: [dato(e.urgencia)] },
{ titulo: "Nombre, grado e identificación del jefe de turno", parrafos: [dato(e.jefeTurno)] },
{ titulo: "Constancia de recepción: autoridad, nombre, cargo, fecha y radicado; o motivo por el que no corresponde", parrafos: [dato(e.constancia)] },
      { titulo: 'Descripción de la emergencia', parrafos: e.descripcion ? e.descripcion.split(/\n\s*\n/) : ['No se registró una descripción de lo ocurrido.'] },
      { titulo: 'Desarrollo de la intervención', parrafos: e.acciones ? [
        'Durante la atención de la emergencia se registraron las siguientes actuaciones:',
        ...e.acciones.split(/\n\s*\n/),
      ] : ['No se registraron las acciones realizadas durante la atención.'] },
      { titulo: 'Personal y recursos movilizados', parrafos: [
        e.personal ? cerrarFrase(`El personal reportado para la atención fue: ${e.personal}`) : 'No se registró el personal que participó en la atención.',
        e.unidades ? cerrarFrase(`Los vehículos y unidades participantes se identificaron como: ${e.unidades}`) : 'No se registraron vehículos o unidades participantes.',
        e.recursos ? cerrarFrase(`Los equipos y recursos utilizados, según el registro del responsable, fueron: ${e.recursos}`) : 'No se consignó información adicional sobre los equipos y recursos utilizados.',
      ] },
      { titulo: 'Resultado de la atención y observaciones', parrafos: e.resultado ? [
        'Como resultado de la atención y para constancia de las observaciones del servicio, el responsable consignó:',
        ...e.resultado.split(/\n\s*\n/),
      ] : ['No se registraron resultados ni observaciones de cierre.'] },
    ],
  };
}

// Exportado para validar el mismo diseño con un PDF real, sin descargarlo.
export function dibujarInformeEmergencia(doc, logo, codigo, cabecera, emergencia) {
  let y;
  let pagina = 0;
  const fuente = (size = 10.5, bold = false, color = TEXTO) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...color);
  };
  const nuevaPagina = () => {
    if (pagina) doc.addPage();
    pagina += 1;
    doc.setFillColor(...AZUL); doc.rect(0, 0, 210, 34, 'F');
    doc.setFillColor(255, 255, 255); doc.roundedRect(17, 7, 22, 22, 2, 2, 'F');
    doc.addImage(logo, 'PNG', 19, 9, 18, 18);
    fuente(10.4, true, [255, 255, 255]); doc.text('CUERPO DE BOMBEROS VOLUNTARIOS', 46, 15);
    fuente(9.5, true, [255, 255, 255]); doc.text('SAN ALBERTO - CESAR', 46, 21);
    fuente(7.6, false, [218, 230, 240]); doc.text('GESTIÓN OPERATIVA  /  INFORME DE EMERGENCIAS', 46, 27);
    doc.setFillColor(...ROJO); doc.rect(0, 34, 210, 1.5, 'F');
    fuente(7.5, false, GRIS); doc.text(pagina === 1 ? 'REGISTRO INSTITUCIONAL DE LA ATENCIÓN' : 'INFORME DE EMERGENCIAS / CONTINUACIÓN', 18, 43);
    y = 53;
  };
  const asegurar = (alto) => { if (y + alto > 267) nuevaPagina(); };
  const parrafo = (texto, { size = 10.5, bold = false, color = TEXTO, espacio = 2 } = {}) => {
    const bloques = String(texto).split(/\n/);
    bloques.forEach((bloque) => {
      fuente(size, bold, color);
      const lineas = doc.splitTextToSize(bloque || ' ', 174);
      // Evita iniciar un párrafo con una sola línea al final de la página.
      asegurar(Math.min(lineas.length, 3) * 5.3);
      lineas.forEach((linea, indice) => {
        asegurar(lineas.length - indice === 2 ? 10.6 : 5.3);
        fuente(size, bold, color); doc.text(linea, 18, y); y += 5.3;
      });
      y += 1;
    });
    y += espacio;
  };
  const tituloSeccion = (titulo) => {
    fuente(11, true, AZUL);
    const lineas = doc.splitTextToSize(titulo, 164);
    asegurar(lineas.length * 5 + 27);
    doc.setFillColor(239, 244, 248); doc.rect(18, y - 4, 174, lineas.length * 5 + 5, 'F');
    doc.setFillColor(...ROJO); doc.rect(18, y - 4, 1.4, lineas.length * 5 + 5, 'F');
    fuente(11, true, AZUL); doc.text(lineas, 23, y + 1);
    y += lineas.length * 5 + 7;
  };
  const ficha = (etiqueta, valor) => {
    fuente(10.2);
    const lineas = doc.splitTextToSize(dato(valor), 126);
    const alto = Math.max(9, lineas.length * 5 + 4);
    if (alto > 190) { parrafo(`${etiqueta}: ${dato(valor)}`); return; }
    asegurar(alto);
    doc.setDrawColor(220, 228, 235); doc.setLineWidth(0.2); doc.line(18, y + alto - 4, 192, y + alto - 4);
    fuente(8.5, true, GRIS); doc.text(etiqueta, 18, y);
    fuente(10.2); doc.text(lineas, 66, y); y += alto;
  };

  nuevaPagina();
  fuente(23, true, AZUL); doc.text('Informe de emergencias', 18, y); y += 9;
  parrafo('Memoria de la atención y de las actuaciones reportadas', { size: 10, color: GRIS, espacio: 5 });
  ficha('TIPO DE EMERGENCIA', emergencia.tipo);
  ficha('FECHA DEL EVENTO', fechaLarga(emergencia.fecha));
  ficha('UBICACIÓN', [emergencia.direccion, emergencia.municipio].filter(Boolean).join(', '));
  ficha('ELABORADO POR', cabecera.responsable);
  ficha('FECHA DEL INFORME', fechaLarga(cabecera.fecha));
  ficha('TURNO / GUARDIA', cabecera.turno);
  y += 6;

  const contenido = construirContenidoEmergencia(cabecera, emergencia);
  tituloSeccion('Síntesis de la atención'); parrafo(contenido.resumen);
  tituloSeccion('Cronología del servicio');
  const cronologia = [
    ['Aviso de la emergencia', emergencia.horaAviso],
    ['Salida de la estación', emergencia.horaSalida],
    ['Llegada al lugar', emergencia.horaLlegada],
    ['Regreso a la estación', emergencia.horaRegreso ? `${emergencia.horaRegreso}${emergencia.fechaRegreso ? ` / ${fechaLarga(emergencia.fechaRegreso)}` : ' / Fecha de regreso no registrada'}` : (emergencia.fechaRegreso ? `${fechaLarga(emergencia.fechaRegreso)} / Hora no registrada` : '')],
  ];
  cronologia.forEach(([etiqueta, valor]) => ficha(etiqueta, valor));
  parrafo('Las horas corresponden a los datos diligenciados por el responsable de la atención.', { size: 8.5, color: GRIS });
  contenido.secciones.forEach((seccion) => {
    tituloSeccion(seccion.titulo);
    seccion.parrafos.forEach((texto) => parrafo(texto));
  });
  tituloSeccion('Evidencias fotográficas');
  if (!(emergencia.fotos || []).length) parrafo('No se adjuntaron fotografías.');
  (emergencia.fotos || []).forEach((foto,i) => {
    nuevaPagina(); tituloSeccion(`Evidencia ${i+1}`);
    parrafo(foto.descripcion || 'Sin descripción registrada');
    const dimensiones = doc.getImageProperties(foto.datos);
    const ancho = Math.min(174,(260-y)*dimensiones.width/dimensiones.height);
    const alto = ancho*dimensiones.height/dimensiones.width;
    doc.addImage(foto.datos,'JPEG',18,y,ancho,alto); y += alto+6;
  });
  fuente(10);
  const lineasNombre = doc.splitTextToSize(dato(cabecera.responsable), 174).length;
  asegurar(48 + Math.max(0, lineasNombre - 1) * 5.3);
  tituloSeccion('Elaboración y firma');
  parrafo('Este informe recoge la información diligenciada por el responsable sobre el servicio atendido.', { size: 9.5, color: GRIS, espacio: 2 });
  asegurar(25);
  doc.setDrawColor(...AZUL); doc.setLineWidth(0.35); doc.line(18, y + 5, 111, y + 5); y += 10;
  parrafo(dato(cabecera.responsable), { size: 10, bold: true, espacio: 0 });
  parrafo('Responsable del informe / firma', { size: 8.5, color: GRIS });

  const paginas = doc.getNumberOfPages();
  for (let numero = 1; numero <= paginas; numero += 1) {
    doc.setPage(numero); doc.setDrawColor(212, 222, 232); doc.setLineWidth(0.3); doc.line(18, 275, 192, 275);
    fuente(7.4, true, AZUL); doc.text(codigo, 18, 281);
    fuente(7.4, false, GRIS); doc.text(`Página ${numero} de ${paginas}`, 192, 281, { align: 'right' });
    fuente(7.2, false, GRIS); doc.text('Bomberos San Alberto - Cesar  |  Emergencias: 315 353 8706', 18, 287);
  }
  doc.setProperties({ title: 'Informe de emergencias - Bomberos San Alberto', subject: dato(emergencia.tipo), author: dato(cabecera.responsable), creator: 'Portal institucional CBVSA' });
  return doc;
}

export async function generarInformeEmergencia(cabecera, emergencia) {
  const JsPDF = obtenerJsPDF();
  const codigo = crearCodigo('EME');
  const logo = await cargarLogo();
  const doc = dibujarInformeEmergencia(new JsPDF({ unit: 'mm', format: 'a4' }), logo, codigo, cabecera, emergencia);
  doc.save(`Informe_emergencia_${codigo}.pdf`);
  return codigo;
}
