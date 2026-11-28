import React, { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ChecklistEquipos from './ChecklistEquipos';
import { equiposEstacion } from '../data/equiposEstacion';

function Prueba() { const [revisiones, setRevisiones] = useState({}); return <ChecklistEquipos revisiones={revisiones} onCambiar={setRevisiones} />; }
test('presenta doce equipos en un formulario y solo habilita los puntos del equipo disponible', () => {
  render(<Prueba />);
  expect(screen.getAllByText(/^Cantidad: 1$/)).toHaveLength(12);
  const punto = equiposEstacion[0].puntos[0];
  const resultado = screen.getByLabelText(`Motobomba de succión: ${punto.nombre}`);
  expect(resultado).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Registro de Motobomba de succión'), { target: { value: 'revisado' } });
  expect(resultado).toBeEnabled();
  fireEvent.change(resultado, { target: { value: 'No correcto' } });
  expect(screen.getByLabelText(`Motobomba de succión: observaciones sobre ${punto.nombre}`)).toBeRequired();
  fireEvent.change(screen.getByLabelText('Registro de Motobomba de succión'), { target: { value: 'no-disponible' } });
  expect(resultado).toBeDisabled(); expect(resultado).toHaveValue('');
  expect(screen.getByLabelText('Motivo o novedad de Motobomba de succión')).toBeRequired();
});
