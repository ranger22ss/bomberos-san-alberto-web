import { fireEvent, render, screen } from '@testing-library/react';
import PersonalPlanta from './PersonalPlanta';
import { generarDocumentoPlanta } from '../services/documentosPlanta';

jest.mock('../services/documentosPlanta', () => ({ generarDocumentoPlanta: jest.fn().mockResolvedValue('PRUEBA') }));

test('muestra las seis categor�as y bloquea un checklist sin listado definitivo', () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Check list estaci�n' }));
  ['Veh�culos', 'Herramientas', 'Uniformes', 'Equipos', 'Cafeter�a', 'Extintores'].forEach((nombre) => {
    fireEvent.click(screen.getByRole('button', { name: nombre }));
    expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeDisabled();
  });
  expect(generarDocumentoPlanta).not.toHaveBeenCalled();
});

test('exige responsable y campos b�sicos en el informe de emergencias', () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Informe de emergencias' }));
  expect(screen.getByLabelText('Nombre y grado del responsable')).toBeRequired();
  expect(screen.getByLabelText('Descripci�n de lo ocurrido *')).toBeRequired();
  expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeEnabled();
});
