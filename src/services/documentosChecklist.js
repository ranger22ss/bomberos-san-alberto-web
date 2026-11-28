import { cargarLogo, crearCodigo, obtenerJsPDF } from './documentosInternos';

const AZUL = [11, 39, 67];
const ROJO = [181, 40, 40];
const GRIS = [91, 108, 125];
const TEXTO = [38, 50, 65];
const estados = ['No correcto', 'No verificado', 'No aplica', 'Correcto'];
const colorEstado = (estado) => estado === 'Correcto' ? [27, 105, 71] : estado === 'No correcto' ? [163, 37, 37] : estado === 'No aplica' ? GRIS : [142, 91, 15];

export function dibujarChecklist(doc, logo, codigo, { titulo, cabecera, secciones }) {
  let y = 0;
  let pagina = 0;
  const fuente = (size = 9.5, bold = false, color = TEXTO) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...color);
  };
  const nuevaPagina = () => {
    if (pagina) doc.addPage();
    pagina += 1;
    doc.setFillColor(...AZUL); doc.rect(0, 0, 210, 34, 'F');
    doc.setFillColor(255, 255, 255); doc.roundedRect(17, 7, 22, 22, 2, 2, 'F');
    doc.addImage(logo, 'PNG', 19, 9, 18, 18, undefined, 'FAST');
    fuente(10.4, true, [255, 255, 255]); doc.text('CUERPO DE BOMBEROS VOLUNTARIOS', 46, 15);
    fuente(9.5, true, [255, 255, 255]); doc.text('SAN ALBERTO - CESAR', 46, 21);
    fuente(7.6, false, [218, 230, 240]); doc.text('GESTIÓN OPERATIVA / CONTROL DE LA ESTACIÓN', 46, 27);
    doc.setFillColor(...ROJO); doc.rect(0, 34, 210, 1.5, 'F');
    fuente(7.5, false, GRIS); doc.text(pagina === 1 ? 'LISTA DE VERIFICACIÓN INSTITUCIONAL' : 'LISTA DE VERIFICACIÓN / CONTINUACIÓN', 18, 43);
    y = 52;
  };
  const asegurar = (alto) => { if (y + alto > 267) nuevaPagina(); };
  const texto = (valor, size = 9.5, bold = false, color = TEXTO) => {
    fuente(size, bold, color);
    doc.splitTextToSize(String(valor || 'No registrado'), 174).forEach((linea) => {
      asegurar(4.8); fuente(size, bold, color); doc.text(linea, 18, y); y += 4.8;
    });
    y += 3;
  };
  const tituloSeccion = (nombre, continuacion = false) => {
    fuente(10.4, true, AZUL);
    const lineas = doc.splitTextToSize(`${nombre}${continuacion ? ' (continuación)' : ''}`, 162);
    asegurar(lineas.length * 5 + 32);
    doc.setFillColor(237, 243, 248); doc.rect(18, y - 4, 174, lineas.length * 5 + 5, 'F');
    doc.setFillColor(...ROJO); doc.rect(18, y - 4, 1.4, lineas.length * 5 + 5, 'F');
    fuente(10.4, true, AZUL); doc.text(lineas, 23, y + 1); y += lineas.length * 5 + 8;
    fuente(7.3, true, GRIS); doc.text('ELEMENTO / VERIFICACIÓN', 21, y); doc.text('RESULTADO / OBSERVACIONES', 125, y); y += 5;
  };
  nuevaPagina();
  fuente(19, true, AZUL);
  doc.splitTextToSize(String(titulo), 174).forEach((linea) => { doc.text(linea, 18, y); y += 8; });
  texto('Registro de la revisión efectuada por el personal responsable', 9.5, false, GRIS);
  texto(`Fecha: ${cabecera.fecha}    |    Turno / guardia: ${cabecera.turno || 'No registrado'}`, 9);
  texto(`Responsable: ${cabecera.responsable}`, 10, true);
  const resultados = secciones.flatMap((seccion) => seccion.filas.map(([, valor]) => estados.find((estado) => String(valor).startsWith(`${estado}.`)))).filter(Boolean);
  if (resultados.length) {
    const contar = (estado) => resultados.filter((valor) => valor === estado).length;
    texto(`${resultados.length} verificaciones registradas   |   Correctas: ${contar('Correcto')}   |   No correctas: ${contar('No correcto')}`, 9, true, AZUL);
    if (contar('No verificado') || contar('No aplica')) texto(`Sin verificar: ${contar('No verificado')}   |   No aplican: ${contar('No aplica')}`, 9, false, GRIS);
  }
  y += 4;
  secciones.forEach((seccion) => {
    tituloSeccion(seccion.titulo);
    seccion.filas.forEach(([etiqueta, valor], indice) => {
      const contenido = String(valor || 'No registrado');
      const estado = estados.find((item) => contenido.startsWith(`${item}.`));
      fuente(9.2, true); const izquierda = doc.splitTextToSize(String(etiqueta), 96);
      const detalle = estado ? contenido.slice(estado.length + 1).trim() : contenido;
      const sinObservaciones = detalle === 'Observaciones: Sin observaciones registradas';
      fuente(9.2); const derecha = estado ? [estado, ...(sinObservaciones ? [] : doc.splitTextToSize(detalle, 62))] : doc.splitTextToSize(contenido, 62);
      let posicion = 0;
      const total = Math.max(izquierda.length, derecha.length);
      const altoCompleto = total * 4.6 + 6;
      if (altoCompleto <= 180 && y + altoCompleto > 267) { nuevaPagina(); tituloSeccion(seccion.titulo, true); }
      while (posicion < total) {
        if (y + 15 > 267) { nuevaPagina(); tituloSeccion(seccion.titulo, true); }
        const capacidad = Math.max(1, Math.floor((267 - y - 7) / 4.6));
        const cantidad = Math.min(capacidad, total - posicion);
        const alto = cantidad * 4.6 + 6;
        doc.setFillColor(...(indice % 2 ? [246, 249, 251] : [255, 255, 255])); doc.rect(18, y, 174, alto, 'F');
        doc.setDrawColor(220, 229, 237); doc.setLineWidth(0.2); doc.line(18, y + alto, 192, y + alto);
        for (let linea = 0; linea < cantidad; linea += 1) {
          const actual = posicion + linea;
          const base = y + 4.5 + linea * 4.6;
          fuente(9.2, true); if (izquierda[actual]) doc.text(izquierda[actual], 21, base);
          else if (actual === posicion && posicion > 0) { fuente(8.5, false, GRIS); doc.text('Observaciones (continuación)', 21, base); }
          fuente(9.2, Boolean(estado && actual === 0), estado && actual === 0 ? colorEstado(estado) : TEXTO);
          if (derecha[actual]) doc.text(derecha[actual], 125, base);
        }
        posicion += cantidad; y += alto;
        if (posicion < total) { nuevaPagina(); tituloSeccion(seccion.titulo, true); }
      }
    });
    y += 8;
  });
  fuente(10); const lineasNombre = doc.splitTextToSize(String(cabecera.responsable), 174).length;
  asegurar(33 + lineasNombre * 4.8); y += 9;
  doc.setDrawColor(...AZUL); doc.setLineWidth(0.35); doc.line(18, y, 115, y); y += 7;
  texto(cabecera.responsable, 10, true); texto('Firma del responsable de la revisión', 8.5, false, GRIS);
  const paginas = doc.getNumberOfPages();
  for (let numero = 1; numero <= paginas; numero += 1) {
    doc.setPage(numero); doc.setDrawColor(212, 222, 232); doc.setLineWidth(0.3); doc.line(18, 275, 192, 275);
    fuente(7.4, true, AZUL); doc.text(`Código: ${codigo}`, 18, 281);
    fuente(7.4, false, GRIS); doc.text(`Página ${numero} de ${paginas}`, 192, 281, { align: 'right' });
    fuente(7.2, false, GRIS); doc.text('Bomberos San Alberto - Cesar  |  Emergencias: 315 353 8706', 18, 287);
  }
  doc.setProperties({ title: titulo, author: cabecera.responsable, subject: 'Lista de verificación institucional', creator: 'Portal institucional CBVSA' });
  return doc;
}

export async function generarDocumentoPlanta(datos) {
  const JsPDF = obtenerJsPDF(); const codigo = crearCodigo('PLA'); const logo = await cargarLogo();
  const doc = dibujarChecklist(new JsPDF({ unit: 'mm', format: 'a4' }), logo, codigo, datos);
  doc.save(`${codigo}.pdf`); return codigo;
}
