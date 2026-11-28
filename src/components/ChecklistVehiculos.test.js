import React, { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ChecklistVehiculos, { revisionVehiculoCompleta, seccionesRevisionVehiculo } from './ChecklistVehiculos';

const elemento = { id: 'prueba', nombre: 'Elemento de prueba' };
const vehiculo = { id: 'prueba', nombre: 'Vehículo de prueba', elementos: [elemento], grupos: [{ id: 'grupo', nombre: 'Grupo de prueba', elementos: [elemento] }] };
function Prueba() {
  const [revision, setRevision] = useState({});
  return <ChecklistVehiculos vehiculos={[vehiculo]} seleccionado="prueba" onSeleccionar={() => {}} revision={revision} onCambiar={setRevision} />;
}

test('inhabilita toda la revisión hasta confirmar presencia y la bloquea al marcar ausencia', () => {
  render(<Prueba />);
  const resultado = screen.getByLabelText('Resultado de Elemento de prueba');
  const observaciones = screen.getByLabelText('Observaciones de Elemento de prueba');
  expect(resultado).toBeDisabled(); expect(observaciones).toBeDisabled();
  fireEvent.click(screen.getByLabelText('El vehículo sí se encuentra en la institución'));
  expect(resultado).toBeEnabled(); expect(observaciones).toBeEnabled();
  fireEvent.change(resultado, { target: { value: 'No correcto' } });
  fireEvent.change(observaciones, { target: { value: 'Novedad reportada' } });
  fireEvent.click(screen.getByLabelText('El vehículo no se encuentra en la institución'));
  expect(resultado).toBeDisabled(); expect(observaciones).toBeDisabled();
  expect(resultado).toHaveValue(''); expect(observaciones).toHaveValue('');
  expect(screen.getByLabelText('Observaciones generales del vehículo')).toBeDisabled();
});

test('una ausencia genera constancia de no revisión y excluye resultados anteriores', () => {
  const revision = { presencia: 'no', elementos: { prueba: { estado: 'Correcto' } } };
  expect(revisionVehiculoCompleta(vehiculo, revision)).toBe(true);
  const secciones = seccionesRevisionVehiculo(vehiculo, revision);
  expect(JSON.stringify(secciones)).toContain('No se realizó la verificación');
  expect(JSON.stringify(secciones)).not.toContain('Correcto');
});

test('impide descargar una revisión presente con elementos sin verificar', () => {
  expect(revisionVehiculoCompleta(vehiculo, { presencia: 'si', elementos: {} })).toBe(false);
  expect(() => seccionesRevisionVehiculo(vehiculo, { presencia: 'si', elementos: {} })).toThrow();
});
