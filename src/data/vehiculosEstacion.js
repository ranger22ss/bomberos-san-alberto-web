// Cantidades y ubicaciones suministradas por la estación. No son cantidades revisadas.
const crearVehiculo = (id, nombre, grupos) => {
  let numero = 0;
  return { id, nombre, grupos: grupos.map(([nombreGrupo, elementos], indice) => ({
    id: `${id}-grupo-${indice + 1}`, nombre: nombreGrupo,
    elementos: elementos.map(([nombreElemento, cantidad]) => {
      numero += 1;
      return { id: `${id}-${numero}`, numero, nombre: nombreElemento, cantidad };
    }),
  })) };
};

export const vehiculosEstacion = [
crearVehiculo('movil-05', 'Móvil 05 - Camioneta de estacas', [
['Cabina', [['Botiquín',1],['Tacos plásticos',2],['Cintas de peligro (una en la guantera)',5],['Llave de rueda tipo L',1],['Bolsa plástica transparente',1],['Cascos',2],['Escoba',1],['Monogafas',1],['Papeles del vehículo','Verificar documentación']]],
['Parte trasera del vehículo', [['Canastillas',2],['Cartón','Cantidad no especificada']]]
]),


crearVehiculo('movil-04', 'Móvil 04 - Camioneta de estacas', [
['Cabina', [['Botiquín',1],['Tacos plásticos',2],['Cintas de peligro (una en la guantera)',5],['Llave de rueda tipo L',1],['Bolsa plástica transparente',1],['Cascos',2],['Escoba',1],['Monogafas',1],['Papeles del vehículo','Verificar documentación']]],
['Parte trasera del vehículo', [['Canastillas',2],['Cartón','Cantidad no especificada']]]
]),

  crearVehiculo('movil-01', 'Móvil 01 - Despliegue rápido', [
    ['Cabina', [
      ['Botiquín', 1], ['Linterna', 1], ['Guía GRE', 1], ['Paleta de pare y siga', 1],
      ['Cinta tubular', 1], ['Chaleco reflectivo', 1], ['Gato hidráulico', 1], ['Inmovilizador de cuello', 1],
      ['Tacos plásticos', 3], ['Macheta con funda', 1], ['Triángulos de peligro', 2], ['Alicate', 1],
      ['Llaves fijas', 10], ['Pico loro', 2], ['Llave expansiva', 1], ['Pistola', 1],
    ]],
    ['Platón', [
      ['Mangueras estructurales (diámetro por confirmar)', 2], ['Extintores multipropósito de 20 lb', 2],
      ['Conos', 2], ['Llave Spanner', 1],
    ]],
  ]),
  crearVehiculo('movil-02', 'Móvil 02 - Carrotanque', [
    ['Cabina', [
      ['Botiquín', 1], ['Caja de tapabocas', 1], ['Linterna', 1], ['Guía GRE', 1], ['Macheta con funda', 1],
      ['Gato hidráulico', 1], ['Chaleco reflectivo', 1], ['Triángulo reflectivo', 1], ['Pistola', 1],
      ['Destornilladores (2 de pala y 1 de estrella)', 3], ['Acople', 1], ['Llave Spanner', 1],
      ['Trajes blancos', 2], ['Llaves fijas', 7], ['Llave de artillería', 1], ['Máscaras NIOSH', 2],
    ]],
    ['Parte superior del vehículo', [
      ['Mangueras de 1½ pulgadas', 4], ['Conos', 4], ['Extintores multipropósito de 20 lb', 2],
      ['Manguera de succión', 1], ['Pala', 1], ['Rastrillo', 1], ['Batefuego', 1], ['Hacha P.', 1],
      ['Tubo PVC en U', 1], ['Varilla en L', 1],
    ]],
  ]),
  crearVehiculo('movil-03', 'Móvil 03 - Máquina extintora', [
    ['Cabina', [
      ['Botiquín', 1], ['Linterna', 1], ['Guía GRE', 1], ['Chaleco reflectivo', 1], ['Cinta de peligro', 1],
      ['Gato hidráulico', 1], ['Máscara NIOSH', 1], ['Paletas de pare y siga', 2], ['Machetas con funda', 2],
      ['Caja de tapabocas', 1], ['Camisa impermeable', 1],
    ]],
    ['Gabinete 01', [['Manguera de aire', 1], ['Cable de inicio de batería', 1], ['Caja de herramientas', 1]]],
    ['Gabinete 02', [
      ['Pistola de 1½ pulgadas', 1], ['Bifurcadoras o Y', 2], ['Pitones forestales de bronce', 2],
      ['Pitones plásticos NH', 2], ['Boquilla de expansión', 1], ['Eductor de espuma', 1], ['Llave Spanner', 1],
      ['Acople hembra de 2½ y macho de 1½ pulgadas', 1], ['Acoples giratorios', 2], ['Filtro barril de succión', 1],
    ]],
    ['Gabinete 03', [
      ['Extintores multipropósito de 10 lb', 2], ['Extintores Solkaflam', 2], ['Extintor Solkaflam', 1],
      ['Extintor de agua a presión', 1], ['Tacos de madera', 4], ['Galones de espuma AFFF', 2],
    ]],
    ['Gabinete 04', [['Equipo de respiración autónoma (SCBA)', 1], ['Conos de peligro', 4]]],
    ['Gabinete 05', [['Chalecos de extricación', 2], ['Prensas de gas', 2], ['Hacha', 1], ['Halligan', 1]]],
    ['Gabinete 06', [['Mangueras de 2½ pulgadas', 3], ['Mangueras de 1½ pulgadas', 3]]],
    ['Parte superior del vehículo', [
      ['Escalera', 1], ['Línea preconectada con pistola', 1], ['Mangueras de succión de 4 pulgadas', 2],
      ['Herramienta McLeod', 1], ['Rastrillo forestal', 1], ['Hacha P.', 1], ['Gato 4 × 4', 2], ['Batefuegos', 2],
      ['Pimpina de disolvente de espuma', 1], ['Manguera estructural de 1½ pulgadas', 1],
    ]],
  ]),
];
