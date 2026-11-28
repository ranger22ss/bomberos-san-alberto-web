import { generarDocumentoPlanta } from './documentosPlanta';
import { obtenerJsPDF } from './documentosInternos';

jest.mock('./documentosInternos', () => ({ cargarLogo: jest.fn().mockResolvedValue('logo'), crearCodigo: () => 'CBVSA-PRUEBA', obtenerJsPDF: jest.fn() }));

test('contin�a narraciones largas en nuevas p�ginas y numera todo el documento', async () => {
  let paginas = 1;
  const doc = {};
  ['setFillColor', 'rect', 'addImage', 'setTextColor', 'setFont', 'setFontSize', 'text', 'setDrawColor', 'setLineWidth', 'line', 'setPage', 'save'].forEach((metodo) => { doc[metodo] = jest.fn(); });
  doc.splitTextToSize = (texto) => texto === 'texto largo' ? Array(160).fill('l�nea') : [texto];
  doc.addPage = jest.fn(() => { paginas += 1; });
  doc.getNumberOfPages = () => paginas;
  obtenerJsPDF.mockReturnValue(function PDF() { return doc; });
  await generarDocumentoPlanta({ titulo: 'Emergencia', cabecera: { fecha: '2026-11-27', responsable: 'Responsable' }, secciones: [{ titulo: 'Atenci�n', filas: [['Descripci�n', 'texto largo']] }] });
  expect(paginas).toBeGreaterThan(2);
  expect(doc.setPage).toHaveBeenCalledTimes(paginas);
  expect(doc.save).toHaveBeenCalledWith('CBVSA-PRUEBA.pdf');
  expect(doc.text).toHaveBeenCalledWith(`P�gina ${paginas} de ${paginas}`, 193, 282, { align: 'right' });
});
