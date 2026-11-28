import { dibujarInformeConductor } from './documentosConductores';
import { formatosConductores, estadoInicialConductor } from './revisionConductores';
jest.mock('./documentosInternos', () => ({ cargarLogo: jest.fn(), crearCodigo: jest.fn(), obtenerJsPDF: jest.fn() }));

test.each(formatosConductores)('reproduce campos, preguntas y cierre del formato $id en tablas paginadas', (formato) => {
  let paginas = 1; const doc = {};
  ['setFont', 'setFontSize', 'setTextColor', 'setDrawColor', 'setLineWidth', 'rect', 'line', 'addImage', 'setFillColor', 'text', 'circle', 'setPage', 'setProperties'].forEach((metodo) => { doc[metodo] = jest.fn(); });
  doc.splitTextToSize = (texto) => [String(texto)]; doc.getTextWidth = (texto) => String(texto).length;
  doc.addPage = jest.fn(() => { paginas += 1; }); doc.getNumberOfPages = () => paginas;
  const datos = { ...estadoInicialConductor(), campos: Object.fromEntries(formato.campos.map((campo) => [campo.id, 'Dato de prueba'])), estados: Object.fromEntries(formato.secciones.flatMap((seccion) => seccion.items).map((item) => [item.id, 'C'])), documentos: Object.fromEntries(formato.documentos.map((campo) => [campo.id, 'SI'])) };
  dibujarInformeConductor(doc, { logo: 'logo', colombia: 'colombia', exterior: 'exterior' }, 'CON-PRUEBA', formato, { fecha: '2026-11-28', responsable: 'Responsable de prueba', turno: 'Guardia' }, datos);
  const textos = doc.text.mock.calls.flatMap(([texto]) => Array.isArray(texto) ? texto : [texto]);
  formato.secciones.flatMap((seccion) => seccion.items).forEach((item) => expect(textos).toContain(item.label));
  expect(textos).toContain(formato.codigo); expect(textos).toContain(formato.version); expect(textos).toContain(formato.fechaAprobacion);
  expect(textos.some((texto) => /^LUN|^DIAS$/.test(texto))).toBe(false);
  expect(doc.setPage).toHaveBeenCalledTimes(paginas);
  expect(textos).toContain(`Página ${paginas} de ${paginas}`);
  expect(textos.includes('EXTERIOR')).toBe(Boolean(formato.exterior));
  expect(textos.includes('CONCLUSIONES DEL JEFE DE OPERACIONES')).toBe(Boolean(formato.exterior));
  const imagenesExterior = doc.addImage.mock.calls.filter(([imagen]) => imagen === 'exterior');
  expect(imagenesExterior).toEqual(formato.exterior
    ? [['exterior', 'JPEG', expect.any(Number), expect.any(Number), 190, expect.any(Number), undefined, 'FAST']]
    : []);
});
