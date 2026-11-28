const punto = (id, nombre, opcional = false) => ({ id, nombre, opcional });
const visual = [
  punto('estructura', 'Carcasa, bastidor y asas sin daños visibles'),
  punto('fijaciones', 'Tuercas y tornillos visibles presentes, sin holguras aparentes; sin desarmar ni reapretar'),
  punto('limpieza', 'Limpieza exterior y ventilación sin obstrucciones visibles'),
  punto('protecciones', 'Tapas, guardas y protecciones previstas para el modelo instaladas y sin daño visible', true),
  punto('fugas', 'Sin fugas visibles ni derrames en el equipo o sus conexiones'),
];
const motor = [
  punto('alimentacion', 'Fuente de energía disponible y conexiones visibles en buen estado, según el tipo de motor'),
  punto('combustible', 'Combustible disponible y tapa del depósito en buen estado, si el motor lo utiliza', true),
  punto('aceite', 'Nivel visible de aceite de motor según indicador y manual, solo si corresponde', true),
  punto('arranque', 'Sistema de arranque o encendido en buen estado visible'),
];
const pruebaMotor = [
  punto('prueba', 'Prueba de encendido realizada según el manual, por personal capacitado, sin fallas ni ruidos anormales'),
  punto('paro', 'Mando de apagado o paro responde en la prueba básica'),
];
const bomba = [
  punto('mangueras', 'Mangueras, acoples y abrazaderas presentes, firmes y sin daños visibles'),
  punto('succion', 'Entrada de succión y filtro o colador limpios y en buen estado, si corresponde', true),
  punto('cebado', 'Antes de la prueba se verificaron el suministro de agua y el cebado exigido por el manual; no operar en seco'),
  punto('bombeo', 'Prueba básica con agua realizada por personal capacitado: bombea sin fugas ni ruidos anormales'),
  punto('paro', 'Mando de apagado o paro responde en la prueba básica'),
];
const motobomba = (id, nombre, ubicacion) => ({
  id, nombre, ubicacion, cantidad: 1, puntos: [...visual, ...motor, ...bomba],
  indicacion: 'Inspección exterior con el equipo apagado y frío. La prueba con agua se realiza únicamente según el manual y por personal capacitado; nunca en seco.',
});
const motosierra = (id, nombre) => ({
  id, nombre, cantidad: 1, puntos: [...visual, ...motor,
    punto('cadena', 'Cadena y espada sin daños visibles y tensión revisada según manual, con el equipo apagado'),
    punto('lubricacion', 'Lubricante de cadena disponible según indicador y manual'),
    punto('freno', 'Freno de cadena, protector de mano y retenedor presentes; funcionamiento comprobado por personal capacitado'),
    ...pruebaMotor,
  ], indicacion: 'Revisión de cadena y espada con el equipo apagado. La prueba se realiza con EPP, área despejada y procedimiento del fabricante; no tocar la cadena en movimiento.',
});

export const equiposEstacion = [
  motobomba('motobomba-succion', 'Motobomba de succión', 'Estación'),
  { id: 'soplador', nombre: 'Soplador', cantidad: 1, puntos: [...visual, ...motor,
    punto('tubo', 'Tubo, boquilla y rejilla de entrada firmes, completos y sin obstrucciones visibles'),
    ...pruebaMotor,
  ], indicacion: 'No introducir manos u objetos en la entrada de aire. Probar solo con el tubo y las protecciones instaladas, según el manual.' },
  { id: 'mandibula', nombre: 'Mandíbula de la vida', cantidad: 1, puntos: [...visual,
    punto('brazos', 'Brazos, puntas o superficies de corte sin fisuras, deformaciones ni desgaste anormal visible'),
    punto('alimentacion', 'Fuente de alimentación del modelo disponible; batería o unidad de potencia revisada según manual'),
    punto('hidraulico', 'Mangueras y acoples hidráulicos visibles en buen estado, sin fugas, si el modelo los utiliza', true),
    punto('movimiento', 'Movimiento básico de apertura y cierre comprobado por personal capacitado, según manual y sin anomalías'),
    punto('mando', 'El mando retorna a su posición segura o neutra según el manual'),
  ], indicacion: 'No tocar ni buscar fugas hidráulicas con la mano, no aflojar conexiones ni hacer pruebas de fuerza o presión. La revisión técnica corresponde a personal especializado.' },
  motobomba('motobomba-movil01', 'Motobomba del vehículo de despliegue rápido', 'Móvil 01'),
  { id: 'hidrolavadora', nombre: 'Hidrolavadora', cantidad: 1, puntos: [...visual,
    punto('alimentacion', 'Alimentación eléctrica o combustible disponible y conexiones visibles en buen estado, según el modelo'),
    punto('manguera', 'Manguera de alta presión, uniones y boquilla sin daño visible y bien instaladas'),
    punto('pistola', 'Pistola, gatillo y seguro en buen estado, sin fugas visibles'),
    punto('agua', 'Suministro de agua disponible y conexiones preparadas antes de encender, según manual'),
    punto('prueba', 'Prueba básica con agua realizada por personal capacitado, sin fugas ni ruidos anormales'),
    punto('paro', 'Apagado y seguro del gatillo responden en la prueba básica'),
  ], indicacion: 'No probar sin suministro de agua ni dirigir el chorro a personas, equipos eléctricos o al propio cuerpo. No manipular conexiones mientras exista presión.' },
  { id: 'bomba-espalda', nombre: 'Motor de espalda / bomba de espalda con botón', cantidad: 1, puntos: [...visual,
    punto('deposito', 'Depósito, tapa y juntas sin grietas ni fugas visibles'),
    punto('arnes', 'Correas, arnés y soporte completos y sin roturas visibles'),
    punto('manguera', 'Manguera, lanza y boquilla completas y sin obstrucciones visibles'),
    punto('alimentacion', 'Fuente de alimentación, si la utiliza, disponible y en buen estado visible según el modelo', true),
    punto('boton', 'Botón o mando de accionamiento responde en la prueba básica con agua, según manual'),
    punto('descarga', 'Entrega de agua por la boquilla comprobada, sin fugas ni fallas visibles'),
  ], indicacion: 'La estación la identificó como una bomba de espalda similar a una fumigadora con botón. No se presume tipo de motor, batería ni combustible. La prueba depende del manual y del uso autorizado del equipo.' },
  { id: 'guadana', nombre: 'Guadaña', cantidad: 1, puntos: [...visual, ...motor,
    punto('cabezal', 'Cabezal o disco sin daño visible y con fijación revisada, con el equipo apagado'),
    punto('deflector', 'Deflector o guarda del elemento de corte completo y en su lugar'),
    punto('arnes', 'Arnés, empuñaduras y mandos en buen estado visible'),
    ...pruebaMotor,
  ], indicacion: 'No manipular el cabezal con el motor encendido. La prueba se realiza con EPP, zona despejada y procedimiento del fabricante.' },
  motobomba('motobomba-carrotanque', 'Motobomba del carrotanque', 'Móvil 02'),
  motobomba('mac3', 'MAC 3 - Motobomba forestal', 'Equipo forestal'),
  motobomba('motobomba-estacas', 'Motobomba para las camionetas de estacas', 'Camionetas de estacas'),
  motosierra('motosierra-pequena', 'Motosierra pequeña'),
  motosierra('motosierra-mediana', 'Motosierra mediana'),
];

export const fuentesRevisionBasica = [
  { nombre: 'Honda - revisión antes de operar motobombas', url: 'https://powerequipment.honda.ca/en/resources/safety/pumps' },
  { nombre: 'Honda - daños por funcionamiento de bombas en seco', url: 'https://powerequipment.honda.com/pumps/pump-troubleshooting' },
  { nombre: 'HURST - revisión visual, funcional y mantenimiento especializado', url: 'https://www.jawsoflife.com/posts/lets-talk-tool-maintenance' },
  { nombre: 'STIHL - seguridad de motosierras', url: 'https://www.stihlusa.com/content/dam/stihl/vu/us/en/download-files/pdf-files/safety-manuals/Chainsaw-Safety-Manual_1.pdf' },
];
