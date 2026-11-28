import { construirContenidoEmergencia, dibujarInformeEmergencia } from './informeEmergencias';

jest.mock('./documentosInternos', () => ({ cargarLogo: jest.fn(), crearCodigo: jest.fn(), obtenerJsPDF: jest.fn() }));

const cabecera = { fecha: '2026-11-28', responsable: 'Responsable de prueba', turno: 'Guardia A' };
test('organiza los hechos sin inventar víctimas, causas ni resultados', () => {
  const contenido = construirContenidoEmergencia(cabecera, { fecha: '2026-11-27', tipo: 'Incendio', municipio: 'San Alberto', descripcion: 'Humo en una bodega.', acciones: 'Enfriamiento del lugar.' });
  expect(contenido.resumen).toContain('San Alberto');
  expect(contenido.secciones[0].parrafos).toEqual(['Humo en una bodega.']);
  expect(contenido.secciones[3].parrafos).toEqual(['No se registraron resultados ni observaciones de cierre.']);
  expect(JSON.stringify(contenido)).not.toMatch(/sin víctimas|causado por|controlado exitosamente/);
});

test('pagina narraciones extensas sin escribir sobre el pie de página', () => {
  let paginas = 1;
  const doc = {};
  ['setFillColor', 'rect', 'roundedRect', 'addImage', 'setTextColor', 'setFont', 'setFontSize', 'text', 'setDrawColor', 'setLineWidth', 'line', 'setPage', 'setProperties'].forEach((metodo) => { doc[metodo] = jest.fn(); });
  doc.splitTextToSize = (texto) => texto === 'MUY LARGO' ? Array(180).fill('Una línea del relato') : [texto];
  doc.addPage = jest.fn(() => { paginas += 1; });
  doc.getNumberOfPages = () => paginas;
  dibujarInformeEmergencia(doc, 'logo', 'CBVSA-EME-PRUEBA', cabecera, { tipo: 'Prueba', descripcion: 'MUY LARGO' });
  expect(paginas).toBeGreaterThan(3);
  expect(doc.setPage).toHaveBeenCalledTimes(paginas);
  expect(doc.text).toHaveBeenCalledWith(`Página ${paginas} de ${paginas}`, 192, 281, { align: 'right' });
  const textoCuerpo = doc.text.mock.calls.filter(([, , y]) => y !== 281 && y !== 287);
  expect(textoCuerpo.every(([, , y]) => y < 267)).toBe(true);
});
