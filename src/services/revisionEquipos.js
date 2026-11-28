import { equiposEstacion } from '../data/equiposEstacion';

export const estadosRevision = ['Correcto', 'No correcto', 'No verificado'];
export function equipoCompleto(equipo, revision) {
  if (!revision) return false;
  if (['no-disponible', 'fuera-servicio'].includes(revision.disponibilidad)) return Boolean(revision.motivo?.trim());
  if (revision.disponibilidad !== 'revisado') return false;
  return equipo.puntos.every((punto) => {
    const respuesta = revision.puntos?.[punto.id];
    const valido = estadosRevision.includes(respuesta?.estado) || (punto.opcional && respuesta?.estado === 'No aplica');
    return valido && (respuesta.estado === 'Correcto' || Boolean(respuesta.observaciones?.trim()));
  });
}
export const revisionEquiposCompleta = (revisiones) => equiposEstacion.every((equipo) => equipoCompleto(equipo, revisiones[equipo.id]));

export function resultadoEquipo(equipo, revision) {
  if (!revision) return 'Pendiente de diligenciar';
  if (revision.disponibilidad === 'fuera-servicio') return 'Fuera de servicio reportado';
  if (revision.disponibilidad === 'no-disponible') return 'No disponible para revisión';
  const respuestas = equipo.puntos.map((punto) => revision.puntos?.[punto.id]);
  if (respuestas.some((respuesta) => respuesta?.estado === 'No correcto')) return 'Con novedades: requiere evaluación del responsable';
  if (!equipoCompleto(equipo, revision) || respuestas.some((respuesta) => respuesta?.estado === 'No verificado')) return 'Comprobaciones pendientes';
  return 'Sin novedades en la revisión básica';
}

export function seccionesRevisionEquipos(revisiones) {
  if (!revisionEquiposCompleta(revisiones)) throw new Error('Completa el registro de los doce equipos.');
  return [
    { titulo: 'Alcance de la revisión', filas: [
      ['Tipo de control', 'Revisión básica del personal de guardia: inspección exterior y comprobaciones funcionales según el manual del equipo. No constituye mantenimiento técnico ni certificación de aptitud.'],
      ['Criterio de uso', 'Ante daños, fugas o fallas, suspender la prueba y comunicar la novedad al responsable. No se debe declarar comprobado un funcionamiento que no fue verificado.'],
    ] },
    { titulo: 'Resumen de los doce equipos', filas: equiposEstacion.map((equipo) => [equipo.nombre, resultadoEquipo(equipo, revisiones[equipo.id])]) },
    ...equiposEstacion.map((equipo) => {
      const revision = revisiones[equipo.id];
      const filas = [['Cantidad y ubicación', `1 unidad${equipo.ubicacion ? ` / ${equipo.ubicacion}` : ''}`], ['Resultado del registro', resultadoEquipo(equipo, revision)]];
      if (revision.disponibilidad !== 'revisado') filas.push(['Motivo / novedad', revision.motivo.trim()], ['Verificación', 'No se realizó la revisión de sus partes ni la prueba de funcionamiento.']);
      else {
        equipo.puntos.forEach((punto) => {
          const respuesta = revision.puntos[punto.id];
          filas.push([punto.nombre, `${respuesta.estado}. Observaciones: ${respuesta.observaciones?.trim() || 'Sin observaciones registradas'}`]);
        });
        filas.push(['Observaciones generales', revision.observaciones?.trim() || 'Sin observaciones registradas']);
      }
      return { titulo: equipo.nombre, filas };
    }),
  ];
}
