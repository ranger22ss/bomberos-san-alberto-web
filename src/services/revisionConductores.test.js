import { formatosConductores, estadoInicialConductor, revisionConductorCompleta } from './revisionConductores';

export const revisionCompleta = (formato) => ({ ...estadoInicialConductor(), campos: { placa: 'PRUEBA-01', conductor: 'Conductor de prueba' }, estados: Object.fromEntries(formato.secciones.flatMap((seccion) => seccion.items).map((item) => [item.id, 'C'])), documentos: Object.fromEntries(formato.documentos.map((item) => [item.id, 'SI'])) });
test('conserva los 39, 37 y 49 puntos de los Excel, incluidos los textos repetidos de origen', () => {
  expect(formatosConductores.map((formato) => formato.secciones.flatMap((seccion) => seccion.items).length)).toEqual([39, 37, 49]);
  const maquina = formatosConductores[2];
  expect(maquina.secciones.flatMap((seccion) => seccion.items).filter((item) => item.label === 'Nivel de Transmisión')).toHaveLength(2);
  expect(maquina.documentos).toHaveLength(4);
  expect(maquina.campos.some((campo) => campo.id === 'kilometrajeEsporadico')).toBe(true);
  formatosConductores.forEach((formato) => {
    expect(formato.secciones.flatMap((seccion) => seccion.items).every((item) => !/^(DIAS|DÍAS|LUN|MAR|MARTES|MIER|MIERC|JUEV|JUEVES|VIER|VIERNES|SAB|SABA|DOM)$/.test(item.label))).toBe(true);
    expect(revisionConductorCompleta(formato, revisionCompleta(formato))).toBe(true);
  });
});

test('No cumple exige observaciones y No aplica solo existe en el formato que lo prevé', () => {
  const formato = formatosConductores[0]; const datos = revisionCompleta(formato); const id = formato.secciones[0].items[0].id;
  datos.estados[id] = 'NC'; expect(revisionConductorCompleta(formato, datos)).toBe(false);
  datos.observaciones = 'Novedad reportada y conclusión de la revisión.'; expect(revisionConductorCompleta(formato, datos)).toBe(true);
  datos.estados[id] = 'NA'; expect(revisionConductorCompleta(formato, datos)).toBe(false);
});

test('las marcas del exterior deben estar descritas por su número', () => {
  const formato = formatosConductores[2]; const datos = revisionCompleta(formato);
  datos.marcas = [{ numero: 1, x: 0.5, y: 0.5 }];
  expect(revisionConductorCompleta(formato, datos)).toBe(false);
  datos.observacionesExterior[0] = { item: '1', turno: 'Diurno', observacion: 'Novedad exterior de prueba.' };
  expect(revisionConductorCompleta(formato, datos)).toBe(true);
});
