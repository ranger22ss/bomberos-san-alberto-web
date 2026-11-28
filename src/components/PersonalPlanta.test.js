import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import PersonalPlanta from './PersonalPlanta';
import { generarDocumentoPlanta } from '../services/documentosPlanta';
import { equiposEstacion } from '../data/equiposEstacion';
import { generarInformeConductor } from '../services/documentosConductores';

jest.mock('../services/documentosPlanta', () => ({ generarDocumentoPlanta: jest.fn().mockResolvedValue('PRUEBA') }));
jest.mock('../services/documentosConductores', () => ({ generarInformeConductor: jest.fn() }));
beforeEach(() => { jest.clearAllMocks(); generarDocumentoPlanta.mockResolvedValue('PRUEBA'); generarInformeConductor.mockResolvedValue('CON-PRUEBA'); });

test('muestra las seis categorías y bloquea un checklist sin listado definitivo', () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Check list estación' }));
  ['Vehículos', 'Herramientas', 'Uniformes', 'Equipos', 'Cafetería', 'Extintores'].forEach((nombre) => {
    fireEvent.click(screen.getByRole('button', { name: nombre }));
    expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeDisabled();
  });
  expect(generarDocumentoPlanta).not.toHaveBeenCalled();
});

test('exige responsable y campos básicos en el informe de emergencias', () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Informe de emergencias' }));
  expect(screen.getByLabelText('Nombre y grado del responsable')).toBeRequired();
  expect(screen.getByLabelText('Descripción de lo ocurrido *')).toBeRequired();
  expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeEnabled();
});

test('genera constancia del móvil ausente sin trasladar ese estado a otro vehículo', async () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Check list estación' }));
  fireEvent.change(screen.getByLabelText('Nombre y grado del responsable'), { target: { value: 'Responsable de prueba' } });
  fireEvent.change(screen.getByLabelText('Vehículo a verificar'), { target: { value: 'movil-01' } });
  fireEvent.click(screen.getByLabelText('El vehículo no se encuentra en la institución'));
  fireEvent.click(screen.getByRole('button', { name: 'Descargar PDF' }));
  await waitFor(() => expect(generarDocumentoPlanta).toHaveBeenCalledTimes(1));
  const documento = generarDocumentoPlanta.mock.calls[0][0];
  expect(documento.titulo).toContain('Móvil 01');
  expect(JSON.stringify(documento.secciones)).toContain('No se realizó la verificación');
  await screen.findByText('PDF generado. Código: PRUEBA');
  fireEvent.change(screen.getByLabelText('Vehículo a verificar'), { target: { value: 'movil-02' } });
  expect(screen.getByLabelText('El vehículo no se encuentra en la institución')).not.toBeChecked();
  expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeDisabled();
});

test('exporta los veinte elementos y sus cantidades al completar el móvil 01', async () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Check list estación' }));
  fireEvent.change(screen.getByLabelText('Nombre y grado del responsable'), { target: { value: 'Responsable de prueba' } });
  fireEvent.change(screen.getByLabelText('Vehículo a verificar'), { target: { value: 'movil-01' } });
  fireEvent.click(screen.getByLabelText('El vehículo sí se encuentra en la institución'));
  const resultados = screen.getAllByRole('combobox').filter((item) => item !== screen.getByLabelText('Vehículo a verificar'));
  expect(resultados).toHaveLength(20);
  resultados.forEach((item) => fireEvent.change(item, { target: { value: 'Correcto' } }));
  fireEvent.change(screen.getByLabelText('Resultado de Botiquín'), { target: { value: 'No correcto' } });
  fireEvent.change(screen.getByLabelText('Observaciones de Botiquín'), { target: { value: 'Reponer insumo' } });
  fireEvent.click(screen.getByRole('button', { name: 'Descargar PDF' }));
  await waitFor(() => expect(generarDocumentoPlanta).toHaveBeenCalledTimes(1));
  const secciones = generarDocumentoPlanta.mock.calls[0][0].secciones;
  expect(secciones[1].filas).toHaveLength(16);
  expect(secciones[2].filas).toHaveLength(4);
  expect(secciones[1].filas[0]).toEqual(['1. Botiquín (cantidad esperada: 1)', 'No correcto. Observaciones: Reponer insumo']);
});

test('descarga un solo documento para los doce equipos, incluyendo los que no se revisaron', async () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Check list estación' }));
  fireEvent.click(screen.getByRole('button', { name: 'Equipos' }));
  fireEvent.change(screen.getByLabelText('Nombre y grado del responsable'), { target: { value: 'Responsable de guardia' } });
  equiposEstacion.forEach((equipo) => {
    fireEvent.change(screen.getByLabelText(`Registro de ${equipo.nombre}`), { target: { value: 'no-disponible' } });
    fireEvent.change(screen.getByLabelText(`Motivo o novedad de ${equipo.nombre}`), { target: { value: 'En revisión por el responsable.' } });
  });
  fireEvent.click(screen.getByRole('button', { name: 'Descargar PDF' }));
  await waitFor(() => expect(generarDocumentoPlanta).toHaveBeenCalledTimes(1));
  const documento = generarDocumentoPlanta.mock.calls[0][0];
  expect(documento.titulo).toContain('equipos');
  expect(documento.secciones[1].filas).toHaveLength(12);
  expect(documento.secciones).toHaveLength(14);
});

test('Conductores descarga su formato y conserva separados los datos de los tres Excel', async () => {
  render(<PersonalPlanta />);
  fireEvent.click(screen.getByRole('button', { name: 'Conductores' }));
  fireEvent.change(screen.getByLabelText('Nombre y grado del responsable'), { target: { value: 'Responsable de turno' } });
  fireEvent.change(screen.getByLabelText('Formato de inspección'), { target: { value: 'livianos' } });
  fireEvent.change(screen.getByLabelText('Nombre conductor *'), { target: { value: 'Conductor de prueba' } });
  fireEvent.change(screen.getByLabelText('Placa *'), { target: { value: 'ABC123' } });
  screen.getAllByRole('combobox').filter((control) => control.getAttribute('aria-label')?.startsWith('Estado ')).forEach((control) => fireEvent.change(control, { target: { value: 'C' } }));
  fireEvent.click(screen.getByRole('button', { name: 'Descargar PDF' }));
  await waitFor(() => expect(generarInformeConductor).toHaveBeenCalledTimes(1));
  expect(generarInformeConductor.mock.calls[0][0].id).toBe('livianos');
  expect(generarDocumentoPlanta).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText('Formato de inspección'), { target: { value: 'carrotanque' } });
  expect(screen.getByLabelText('Placa *')).toHaveValue('');
  expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Formato de inspección'), { target: { value: 'livianos' } });
  expect(screen.getByLabelText('Placa *')).toHaveValue('ABC123');
});
