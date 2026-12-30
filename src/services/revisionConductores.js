import formatos from '../data/formatosConductores.json';

export const nivelesCombustible = ['Lleno', '3/4', 'Medio', '1/4', 'Vacío'];
export { formatos as formatosConductores };
export const filasVaciasExterior = () => Array.from({ length: 5 }, () => ({ item: '', turno: '', observacion: '' }));
export const filasVaciasConclusiones = () => Array.from({ length: 5 }, () => ({ item: '', conclusion: '' }));
export const estadoInicialConductor = () => ({ vehiculoCombustible: '', nivelCombustible: '', campos: {}, estados: {}, documentos: {}, cierre: {}, observaciones: '', ordenes: '', marcas: [], observacionesExterior: filasVaciasExterior(), conclusiones: filasVaciasConclusiones() });
export function revisionConductorCompleta(formato, datos) {
  if (!formato || !datos) return false;
  if (!nivelesCombustible.includes(datos.nivelCombustible) || !['Móvil 01 - Despliegue rápido', 'Móvil 02 - Carrotanque', 'Móvil 03 - Máquina extintora', 'Móvil 04 - Camioneta de estacas', 'Móvil 05 - Camioneta de estacas'].includes(datos.vehiculoCombustible)) return false;
  if (formato.campos.some((campo) => campo.requerido && !datos.campos?.[campo.id]?.trim())) return false;
  const permitidos = formato.permiteNA ? ['C', 'NC', 'NA'] : ['C', 'NC'];
  if (formato.secciones.some((seccion) => seccion.items.some((item) => !permitidos.includes(datos.estados?.[item.id])))) return false;
  if (formato.documentos.some((campo) => !['SI', 'NO', 'NA'].includes(datos.documentos?.[campo.id]))) return false;
  if (Object.values(datos.estados || {}).includes('NC') && !datos.observaciones?.trim()) return false;
  if (Object.values(datos.documentos || {}).includes('NO') && !datos.observaciones?.trim()) return false;
  // Una marca sobre el exterior debe tener su observación identificada.
  if ((datos.marcas || []).some((marca) => !(datos.observacionesExterior || []).some((fila) => String(fila.item).trim() === String(marca.numero) && fila.observacion?.trim()))) return false;
  return true;
}
