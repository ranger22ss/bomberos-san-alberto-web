import { vehiculosEstacion } from './vehiculosEstacion';

test('conserva los 20, 26 y 48 ítems suministrados, con cantidades e identificadores únicos', () => {
  const totales = vehiculosEstacion.map((vehiculo) => vehiculo.grupos.flatMap((grupo) => grupo.elementos));
  expect(totales.map((elementos) => elementos.length)).toEqual([20, 26, 48]);
  const elementos = totales.flat();
  expect(new Set(elementos.map((item) => item.id)).size).toBe(94);
  expect(elementos.every((item) => item.cantidad > 0)).toBe(true);
  totales.forEach((items) => expect(items.map((item) => item.numero)).toEqual(items.map((_, indice) => indice + 1)));
  expect(totales[0][16]).toMatchObject({ nombre: 'Mangueras estructurales (diámetro por confirmar)', cantidad: 2 });
  expect(totales[2][25]).toMatchObject({ nombre: 'Extintores Solkaflam', cantidad: 2 });
  expect(totales[2][26]).toMatchObject({ nombre: 'Extintor Solkaflam', cantidad: 1 });
});
