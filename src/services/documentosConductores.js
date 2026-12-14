import { cargarLogo, crearCodigo, obtenerJsPDF } from './documentosInternos';
import { nivelesCombustible, revisionConductorCompleta } from './revisionConductores';
import escudoColombia from '../assets/conductores-colombia.png';
import esquemaExterior from '../assets/conductores-exterior.jpeg';

const imagenDatos = (url, jpeg = false) => new Promise((resolve, reject) => {
  const imagen = new Image();
  imagen.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = imagen.naturalWidth; canvas.height = imagen.naturalHeight;
    canvas.getContext('2d').drawImage(imagen, 0, 0);
    resolve(canvas.toDataURL(jpeg ? 'image/jpeg' : 'image/png', 0.92));
  };
  imagen.onerror = reject; imagen.src = url;
});

// Este diseño conserva las secciones y los campos de los Excel suministrados.
// La cuadrícula semanal se sustituye por una sola revisión C / NC por fecha.
export function dibujarInformeConductor(doc, imagenes, codigo, formato, cabecera, datos) {
  let y = 43;
  let pagina = 0;
  const fin = 274;
  const fuente = (size = 8.5, bold = false) => { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(20); };
  const nuevaPagina = () => {
    if (pagina) doc.addPage(); pagina += 1;
    doc.setDrawColor(30); doc.setLineWidth(0.3); doc.rect(10, 10, 190, 26);
    doc.line(50, 10, 50, 36); doc.line(155, 10, 155, 36);
    doc.addImage(imagenes.logo, 'PNG', 12, 14, 17, 17, undefined, 'FAST');
    doc.addImage(imagenes.colombia, 'PNG', 31, 14, 16, 17, undefined, 'FAST');
    fuente(9.4, true); const titulo = doc.splitTextToSize(formato.titulo, 99); doc.text(titulo, 102.5, 19, { align: 'center', lineHeightFactor: 1.25 });
    fuente(7.7); doc.text(formato.codigo, 157, 17); doc.text(formato.version, 157, 24); doc.text(formato.fechaAprobacion, 157, 31);
    y = 43;
  };
  const asegurar = (alto) => { if (y + alto > fin) nuevaPagina(); };
  const encabezado = (titulo, estado = false) => {
    fuente(9, true); const lineas = doc.splitTextToSize(titulo, estado ? 154 : 184);
    const alto = lineas.length * 4.5 + 4;
    asegurar(alto + 15); doc.setFillColor(225, 225, 225); doc.rect(10, y, 190, alto, 'FD');
    lineas.forEach((linea, indice) => doc.text(linea, 13, y + 4.2 + indice * 4.5));
    if (estado) { doc.line(170, y, 170, y + alto); doc.text('ESTADO', 185, y + 4.2, { align: 'center' }); }
    y += alto;
  };
  const tabla = (titulos, filas, anchos, opciones = {}) => {
    const limite = opciones.minAlto || 7;
    const cabeceraTabla = () => {
      fuente(8.2, true);
      const textos = titulos.map((titulo, indice) => doc.splitTextToSize(titulo, anchos[indice] - 4));
      const alto = Math.max(...textos.map((texto) => texto.length)) * 4.2 + 4;
      asegurar(alto + 8); let x = 10;
      textos.forEach((lineas, indice) => { doc.setFillColor(240, 240, 240); doc.rect(x, y, anchos[indice], alto, 'FD'); lineas.forEach((linea, i) => doc.text(linea, x + 2, y + 4.2 + i * 4.2)); x += anchos[indice]; }); y += alto;
    };
    if (titulos) cabeceraTabla();
    filas.forEach((fila) => {
      const celdas = Array.isArray(fila) ? fila : fila.celdas;
      fuente(8.5);
      const lineas = celdas.map((celda, indice) => doc.splitTextToSize(String(celda ?? '') || ' ', anchos[indice] - 4));
      const numeroLineas = Math.max(...lineas.map((texto) => texto.length));
      const altoCompleto = Math.max(limite, numeroLineas * 4.2 + 4);
      if (altoCompleto < 200 && y + altoCompleto > fin) { nuevaPagina(); if (titulos) cabeceraTabla(); }
      let posicion = 0;
      while (posicion < numeroLineas) {
        if (y + 9 > fin) { nuevaPagina(); if (titulos) cabeceraTabla(); }
        const capacidad = Math.max(1, Math.floor((fin - y - 4) / 4.2));
        const cantidad = Math.min(capacidad, numeroLineas - posicion);
        const alto = Math.max(cantidad * 4.2 + 4, posicion === 0 && numeroLineas <= capacidad ? limite : 0);
        let x = 10; fuente(8.5);
        for (let indice = 0; indice < lineas.length; indice += 1) {
          const texto = lineas[indice];
          doc.rect(x, y, anchos[indice], alto);
          for (let i = 0; i < cantidad; i += 1) {
            const contenido = texto[posicion + i]; if (!contenido) continue;
            const base = y + 4.2 + i * 4.2;
            doc.text(contenido, x + 2, base);
            if (fila.subrayado && indice === 0) doc.line(x + 2, base + 0.7, Math.min(x + anchos[indice] - 2, x + 2 + doc.getTextWidth(contenido)), base + 0.7);
          }
          x += anchos[indice];
        }
        y += alto; posicion += cantidad;
        if (posicion < numeroLineas) { nuevaPagina(); if (titulos) cabeceraTabla(); }
      }
    });
    y += 3;
  };
  const bloqueCampos = (campos, grupo = 'campos') => {
    const filas = [];
    for (let indice = 0; indice < campos.length; indice += 2) {
      const valores = campos.slice(indice, indice + 2).map((campo) => `${campo.label}: ${datos[grupo]?.[campo.id] || '________________'}`);
      if (valores.length === 1) valores.push(''); filas.push(valores);
    }
    tabla(null, filas, [95, 95]);
  };
  const firma = (titulo, nombre) => `${titulo}\n${nombre || '________________________'}\nFirma: ________________________`;
  nuevaPagina();
  tabla(null, [[`Inspeccionado por/cargo: ${cabecera.responsable}`, `Fecha inspección: ${cabecera.fecha}\nTurno / guardia: ${cabecera.turno || '____________'}`]], [125, 65]);
  if (formato.operacion) encabezado(formato.operacion);
  bloqueCampos(formato.id === 'maquina' ? formato.campos.slice(0, 6) : formato.campos);
  if (formato.entregaEsporadica) { encabezado(formato.entregaEsporadica); bloqueCampos(formato.campos.slice(6)); }
  if (formato.documentos.length) {
    encabezado('DOCUMENTACIÓN DE LA MÁQUINA');
    tabla(['Documento', 'SI', 'NO'], formato.documentos.map((campo) => ({ celdas: [campo.label, datos.documentos[campo.id] === 'SI' ? 'X' : '', datos.documentos[campo.id] === 'NO' ? 'X' : ''], subrayado: datos.documentos[campo.id] === 'NA' })), [160, 15, 15]);
  }
  encabezado('COMANDO - NIVEL DE COMBUSTIBLE');
  tabla(null, [['Vehículo', datos.vehiculoCombustible || 'No registrado']], [45, 145]);
  tabla(nivelesCombustible, [nivelesCombustible.map((nivel) => datos.nivelCombustible === nivel ? 'X' : '')], [38, 38, 38, 38, 38]);
  formato.secciones.forEach((seccion) => {
    encabezado(seccion.titulo, true);
    tabla(['ELEMENTOS DE OPERACIÓN', 'C', 'NC'], seccion.items.map((item) => ({ celdas: [item.label, datos.estados[item.id] === 'C' ? 'X' : '', datos.estados[item.id] === 'NC' ? 'X' : ''], subrayado: datos.estados[item.id] === 'NA' })), [160, 15, 15]);
  });
  asegurar(28);
  tabla(null, [[firma(formato.firmas[0], datos.campos.conductor), firma(formato.firmas[1], datos.cierre?.sst)]], [95, 95], { minAlto: 21 });
  encabezado('OBSERVACIONES'); tabla(null, [[datos.observaciones || ' ']], [190], { minAlto: 28 });
  if (formato.id === 'livianos') {
    tabla(null, [[`Responsable: ${datos.cierre?.responsableCorrectivo || '________________'}`, 'Firma: ________________________'], [`Verificador del correctivo: ${datos.cierre?.verificador || '________________'}`, `Fecha correctivo: ${datos.cierre?.fechaCorrectivo || '________________'}`]], [95, 95]);
  } else if (formato.id === 'carrotanque') {
    tabla(null, [[firma('Firma Conductor', datos.campos.conductor)]], [190], { minAlto: 20 });
    tabla(null, [[`Notificado Responsable del área: ${datos.cierre?.notificado || '________________'}`, `Fecha: ${datos.cierre?.fechaNotificacion || '________________'}`, `Fecha de Correctivo: ${datos.cierre?.fechaCorrectivo || '________________'}`]], [80, 55, 55]);
    tabla(null, [[`Fecha seguimiento compromisos: ${datos.cierre?.fechaSeguimiento || '________________'}`]], [190]);
  } else {
    tabla(null, [['C: CUMPLE     NC: NO CUMPLE     Elemento subrayado: No aplica.'], [formato.notas[0]]], [190]);
    encabezado('ÓRDENES DE SERVICIO QUE APLICAN'); tabla(null, [[datos.ordenes || ' ']], [190], { minAlto: 20 });
    tabla(null, [[formato.notas[1]], [firma('Jefe operativo', datos.cierre?.jefeOperativo)], [formato.notas[2]]], [190]);
    nuevaPagina(); encabezado('EXTERIOR');
    const altoImagen = 190 * 902 / 1300;
    doc.addImage(imagenes.exterior, 'JPEG', 10, y, 190, altoImagen, undefined, 'FAST');
    (datos.marcas || []).forEach((marca) => {
      const x = 10 + marca.x * 190; const base = y + marca.y * altoImagen;
      doc.setFillColor(255, 255, 255); doc.setDrawColor(0); doc.circle(x, base, 2.5, 'FD'); fuente(7, true); doc.text(String(marca.numero), x, base + 0.8, { align: 'center' });
    });
    y += altoImagen + 4;
    tabla(['ITEM', 'TURNO', 'OBSERVACIONES'], datos.observacionesExterior.map((fila) => [fila.item, fila.turno, fila.observacion]), [18, 30, 142], { minAlto: 11 });
    tabla(['ITEM', 'CONCLUSIONES DEL JEFE DE OPERACIONES'], datos.conclusiones.map((fila) => [fila.item, fila.conclusion]), [18, 172], { minAlto: 12 });
  }
  const paginas = doc.getNumberOfPages();
  for (let numero = 1; numero <= paginas; numero += 1) {
    doc.setPage(numero); fuente(7); doc.text(`Registro: ${codigo}`, 10, 284); doc.text(`Página ${numero} de ${paginas}`, 200, 284, { align: 'right' });
  }
  doc.setProperties({ title: formato.titulo, author: cabecera.responsable, subject: formato.codigo, creator: 'Portal privado CBVSA - Conductores' });
  return doc;
}

export async function generarInformeConductor(formato, cabecera, datos) {
  if (!revisionConductorCompleta(formato, datos)) throw new Error('La revisión está incompleta.');
  const JsPDF = obtenerJsPDF(); const codigo = crearCodigo('CON');
  const [logo, colombia, exterior] = await Promise.all([cargarLogo(), imagenDatos(escudoColombia), formato.exterior ? imagenDatos(esquemaExterior, true) : Promise.resolve(null)]);
  const doc = dibujarInformeConductor(new JsPDF({ unit: 'mm', format: 'a4' }), { logo, colombia, exterior }, codigo, formato, cabecera, datos);
  doc.save(`${formato.codigo.replace(/\s/g, '')}_${codigo}.pdf`); return codigo;
}
