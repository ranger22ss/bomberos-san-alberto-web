import { cargarLogo, crearCodigo, obtenerJsPDF } from './documentosInternos';

// Texto dividido por líneas para admitir listados y narraciones de varias páginas.
export async function generarDocumentoPlanta({ titulo, cabecera, secciones }) {
  const JsPDF = obtenerJsPDF();
  const doc = new JsPDF({ unit: 'mm', format: 'a4' });
  const logo = await cargarLogo();
  const codigo = crearCodigo('PLA');
  let y = 52;
  const membrete = () => {
    doc.setFillColor(11, 39, 67); doc.rect(10, 10, 190, 31, 'F');
    doc.setFillColor(255, 255, 255); doc.rect(14, 13, 26, 25, 'F');
    doc.addImage(logo, 'PNG', 16, 14, 22, 22, undefined, 'FAST');
    doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(11);
    doc.text('CUERPO DE BOMBEROS VOLUNTARIOS', 116, 23, { align: 'center' });
    doc.text('SAN ALBERTO - CESAR', 116, 30, { align: 'center' });
    doc.setDrawColor(181, 40, 40); doc.setLineWidth(1); doc.line(10, 42, 200, 42);
    y = 52;
  };
  const linea = (contenido, bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(10);
    const lineas = doc.splitTextToSize(String(contenido), 174);
    lineas.forEach((texto) => {
      if (y > 263) { doc.addPage(); membrete(); doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(10); }
      doc.setTextColor(25, 35, 48); doc.text(texto, 18, y); y += 5;
    });
    y += 3;
  };
  membrete(); linea(titulo.toUpperCase(), true);
  linea(`Fecha: ${cabecera.fecha}`); linea(`Responsable: ${cabecera.responsable}`); linea(`Turno o guardia: ${cabecera.turno || 'No registrado'}`);
  secciones.forEach((seccion) => {
    if (y > 231) { doc.addPage(); membrete(); }
    linea(seccion.titulo, true);
    seccion.filas.forEach(([etiqueta, valor]) => {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(10);
      const altoEtiqueta = doc.splitTextToSize(String(etiqueta), 174).length * 5 + 3;
      if (y + altoEtiqueta + 8 > 263) { doc.addPage(); membrete(); }
      linea(etiqueta, true); linea(valor);
    });
  });
  if (y > 239) { doc.addPage(); membrete(); }
  y += 12; linea('Firma del responsable: __________________________________');
  const paginas = doc.getNumberOfPages();
  for (let numero = 1; numero <= paginas; numero += 1) {
    doc.setPage(numero); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(70);
    doc.text(`Código: ${codigo}`, 18, 282);
    doc.text(`Página ${numero} de ${paginas}`, 193, 282, { align: 'right' });
  }
  doc.save(`${codigo}.pdf`);
  return codigo;
}
