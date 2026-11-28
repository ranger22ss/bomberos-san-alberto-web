import { equiposEstacion } from '../data/equiposEstacion';
import { equipoCompleto, revisionEquiposCompleta, resultadoEquipo, seccionesRevisionEquipos } from './revisionEquipos';

const correcto = (equipo) => ({ disponibilidad: 'revisado', puntos: Object.fromEntries(equipo.puntos.map((punto) => [punto.id, { estado: 'Correcto' }])) });
test('incluye los doce equipos con una unidad y puntos únicos dentro de cada equipo', () => {
  expect(equiposEstacion).toHaveLength(12);
  expect(new Set(equiposEstacion.map((equipo) => equipo.id)).size).toBe(12);
  equiposEstacion.forEach((equipo) => {
    expect(equipo.cantidad).toBe(1);
    expect(new Set(equipo.puntos.map((punto) => punto.id)).size).toBe(equipo.puntos.length);
  });
  expect(equiposEstacion.find((equipo) => equipo.id === 'mac3').nombre).toContain('Motobomba forestal');
  expect(equiposEstacion.find((equipo) => equipo.id === 'bomba-espalda').puntos.some((punto) => punto.id === 'boton')).toBe(true);
});

test('no verificado exige motivo y nunca se convierte en una revisión sin novedades', () => {
  const equipo = equiposEstacion[0]; const revision = correcto(equipo);
  revision.puntos.bombeo = { estado: 'No verificado' };
  expect(equipoCompleto(equipo, revision)).toBe(false);
  revision.puntos.bombeo.observaciones = 'No había suministro de agua para una prueba segura.';
  expect(equipoCompleto(equipo, revision)).toBe(true);
  expect(resultadoEquipo(equipo, revision)).toBe('Comprobaciones pendientes');
});

test('No aplica solo se acepta en puntos opcionales y con justificación', () => {
  const equipo = equiposEstacion[0]; const revision = correcto(equipo);
  revision.puntos.estructura = { estado: 'No aplica', observaciones: 'Texto' };
  expect(equipoCompleto(equipo, revision)).toBe(false);
  revision.puntos.estructura = { estado: 'Correcto' };
  revision.puntos.aceite = { estado: 'No aplica', observaciones: 'El modelo no dispone de ese indicador.' };
  expect(equipoCompleto(equipo, revision)).toBe(true);
});

test('un PDF único incluye los doce equipos, los resultados y los que no fueron revisados', () => {
  const revisiones = Object.fromEntries(equiposEstacion.map((equipo) => [equipo.id, correcto(equipo)]));
  revisiones.mac3 = { disponibilidad: 'no-disponible', motivo: 'En servicio fuera de la estación.' };
  revisiones.soplador.puntos.estructura = { estado: 'No correcto', observaciones: 'Carcasa con daño visible.' };
  expect(revisionEquiposCompleta(revisiones)).toBe(true);
  const secciones = seccionesRevisionEquipos(revisiones);
  expect(secciones[1].filas).toHaveLength(12);
  expect(secciones).toHaveLength(14);
  const mac = secciones.find((seccion) => seccion.titulo.startsWith('MAC 3'));
  expect(JSON.stringify(mac)).toContain('No se realizó la revisión');
  expect(JSON.stringify(mac)).not.toContain('Correcto.');
  expect(resultadoEquipo(equiposEstacion[1], revisiones.soplador)).toContain('Con novedades');
});
