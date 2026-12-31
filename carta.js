// Carta de PuntoRoll Sushi · datos.
// Para cambiar un precio, un nombre o una descripción, editá solo este archivo.
// Sin stock: agregá `sinStock: true` (hasta nuevo aviso) o `sinStock: '2026-12-31'` (hasta ese día inclusive, vuelve solo).
//   Va en un plato, en un roll de `rolls` (solo para los sueltos), en un tamaño de combo o en toda la familia del combo.
//   Para una sola variedad: opcionesSinStock: { 'Con res': true }.
// Fuente: "Carta Punto Roll D.pdf", recibida el 06/12/2026.
// `revisar` va siempre en la misma línea del plato. Deja una nota que solo se ve en modo revisión (index.html?revision). Borrala cuando esté confirmado.

window.CARTA = {
  moneda: '$',

  // Pedidos por WhatsApp. Número indicado por Debra el 03/12/2026. Solo dígitos, con 549 adelante.
  pedidos: { whatsapp: '5491151793990', // WhatsApp Business desde el 10/12/2026
    saludo: 'Hola PuntoRoll, quiero hacer este pedido:',
    consulta: '¡Hola PuntoRoll! Tengo una consulta.' }, // consulta: mensaje del globo de WhatsApp
  // Fotos: archivos en assets/fotos/ (sin extensión .jpg). Son de banco: la carta las marca como ilustrativas. Créditos en FOTOS.md.
  instagram: { usuario: '@punto.rollsushi', url: 'https://www.instagram.com/punto.rollsushi/' },

  // ───── Promo con fecha ─────
  // Se muestra sola entre `desde` y `hasta` (inclusive, hora argentina) y después vuelven los precios regulares.
  // `precio` es el precio final. El regular y el porcentaje salen de la sección Combos. Para apagarla antes: activa: false.
  promo: {
    activa: true, nombre: 'Promo de Navidad', titulo: 'Hasta 15% en combos', navidad: true,
    desde: '2026-12-06', hasta: '2026-12-31',
    combos: [
      { familia: 'Especiales', piezas: 32, precio: 44550 },
      { familia: 'Especiales', piezas: 46, precio: 56800 },
      { familia: 'Salmón',     piezas: 32, precio: 42450 },
      { familia: 'Salmón',     piezas: 46, precio: 55250 },
      { familia: 'Clásicos',   piezas: 32, precio: 33750 },
      { familia: 'Clásicos',   piezas: 42, precio: 37800 },
      { familia: 'Veggie',     piezas: 32, precio: 31000 },
      { familia: 'Crunch',     piezas: 22, precio: 30150 },
    ],
  },

  // ───── Pedidos para las fiestas ─────
  // Hasta `hasta` (inclusive, hora argentina) la carta muestra el aviso y, en «¿Para cuándo?», un botón por fecha.
  // Después del cierre los botones desaparecen y la carta no deja pedir para esas fechas. Cierre de Año Nuevo: 31/12/2026 a las 16.
  // `hasta` cierra solo a esa hora: después devuelve un año pasado, para que la carta lo tome como vencido. Para otra fiesta alcanza con una fecha: hasta: '2027-12-29'.
  fiestas: {
    activa: true, get hasta() { return Date.now() < Date.parse('2026-12-31T16:00:00-03:00') ? '2026-12-31' : '1999-12-31'; },
    aviso: 'Pedidos para hoy, 31/12: hasta las 16.',
    dias: [
      { dia: '2026-12-24', nombre: 'Navidad' },
      { dia: '2026-12-31', nombre: 'Año Nuevo' },
    ],
  },

  // ───── Cupones ─────
  // Sin cupones. Este archivo es público: cualquiera puede leer un código, compartirlo o usarlo muchas veces.
  // No cargar acá códigos para clientes que ya compraron.
  cupones: [],

  // ───── Entrega y pago ─────
  entregas: [
    { id: 'envio',  nombre: 'Envío',  ayuda: 'Con tu dirección te confirmamos por WhatsApp si llegamos y cuánto sale.' },
    { id: 'retiro', nombre: 'Retiro', ayuda: 'Te pasamos el lugar y el horario por WhatsApp.' },
  ],
  pagos: [
    { id: 'transferencia', nombre: 'Transferencia', ayuda: 'Te pasamos el alias por WhatsApp.' },
    { id: 'mercadopago',   nombre: 'Mercado Pago',  ayuda: 'Te mandamos el link por WhatsApp.' },
    { id: 'efectivo',      nombre: 'Efectivo',      ayuda: 'Para reservar, podemos pedirte una seña. Te lo confirmamos por WhatsApp.' },
  ],
  // Seña para pagos en efectivo, en porcentaje del total. Con 0 no se calcula; con 50, la carta muestra el monto y lo suma al mensaje.
  senaEfectivo: 0,

  // Lo que se ofrece dentro del pedido cuando todavía no hay entradas. Van los nombres exactos de los platos.
  sugeridos: ['Croquetas de choclo', 'Langostinos rebozados', 'Croquetas de salmón'],

  // Cada roll se define una vez y los combos lo nombran por su clave.
  rolls: {
    'atun':              { nombre: 'Atún',                 desc: 'Atún y palta, cubierto de sésamo mixto.' },
    'kanikama':          { nombre: 'Kanikama',             desc: 'Kanikama, queso philadelphia y palta, cubierto de sésamo mixto.' },
    'crunch-lango':      { nombre: 'Crunch lango',         desc: 'Langostino, queso philadelphia y palta, rebozado en panko.' },
    'philadelphia':      { nombre: 'Philadelphia',         desc: 'Salmón y queso philadelphia, cubierto de sésamo mixto.' },
    'salmon-cocido':     { nombre: 'Salmón cocido',        desc: 'Salmón cocido, cubierto de batata crocante, con salsa de maracuyá.' },
    'maki-blanco':       { nombre: 'Maki blanco',          desc: 'Maki de pesca blanca, queso y palta.' },
    'new-york':          { nombre: 'New York',             desc: 'Salmón y palta, cubierto de sésamo mixto.' },
    'new-york-phila':    { nombre: 'New York phila',       desc: 'Salmón, queso philadelphia y palta, cubierto de sésamo mixto.' },
    'salmon-crunch':     { nombre: 'Salmón crunch',        desc: 'Salmón, queso philadelphia y palta, rebozado en panko.' },
    'smoked-salmon':     { nombre: 'Smoked salmón',        desc: 'Salmón ahumado, queso philadelphia y palta, cubierto de sésamo.' },
    'nori-furai':        { nombre: 'Nori furai',           desc: 'Sin arroz: salmón, queso philadelphia y palta en alga nori, rebozado en panko, con hilos de batata crocante y salsa de maracuyá.' },
    'nigiri-salmon':     { nombre: 'Nigiri de salmón',     desc: 'Bocado de arroz con salmón arriba.' },
    'nigiri-blanca':     { nombre: 'Nigiri de pesca blanca', desc: 'Bocado de arroz con pesca blanca arriba.' },
    'nigiri-furai':      { nombre: 'Nigiri furai',         desc: 'Nigiri de salmón rebozado en panko.' },
    'sashimi':           { nombre: 'Sashimi',              desc: 'Lámina de salmón crudo, sin arroz.' },
    'sashimi-furai':     { nombre: 'Sashimi furai',        desc: 'Sashimi rebozado en panko.' },
    'sashimi-flameado':  { nombre: 'Sashimi de salmón flameado', desc: 'Lámina de salmón flameado, sin arroz.' },
    'geisha':            { nombre: 'Geisha',               desc: 'Feta de salmón rellena de queso philadelphia y palta.' },
    'geisha-furai':      { nombre: 'Geisha furai',         desc: 'Geisha rebozada en panko.' },
    'geisha-tropical':   { nombre: 'Geisha tropical',      desc: 'Mango y palta, con batata y salsa de maracuyá.' },
    'croqueta-salmon':   { nombre: 'Croqueta de salmón cocido', desc: '' },
    // Veggie
    'reina-veggie':      { nombre: 'Reina veggie',         veggie: true, desc: 'Queso philadelphia y palta. Arriba lleva mango, batata crocante y salsa de maracuyá.' },
    'rabbit-veggie':     { nombre: 'Rabbit veggie',        veggie: true, desc: 'Queso philadelphia y zanahoria. Arriba lleva palta, sésamo y salsa teriyaki.' },
    'avocado-crunch':    { nombre: 'Avocado crunch veggie', veggie: true, desc: 'Queso philadelphia y palta, rebozado en panko.' },
    'fiesta-veggie':     { nombre: 'Fiesta veggie',        veggie: true, desc: 'Queso philadelphia, pepino, zanahoria y palta, cubierto de sésamo mixto.' },
    'tropical-veggie':   { nombre: 'Tropical veggie',      veggie: true, desc: 'Mango, pepino y palta, cubierto de verdeo.' },
    'palmito-veggie':    { nombre: 'Palmito veggie',       veggie: true, desc: 'Palmito y queso, con mango, batata crocante y salsa de maracuyá arriba.' },
    'nigiri-veggie':     { nombre: 'Nigiri veggie',        desc: 'Bocado de arroz con palta arriba.' },
    'nigiri-tropical':   { nombre: 'Nigiri tropical veggie', desc: 'Bocado de arroz con palta y salsa de maracuyá.' },
    // Especiales
    'lango-vip':         { nombre: 'Lango vip',            desc: 'Langostino, queso philadelphia y palta, cubierto de salmón flameado y caramelizado.' },
    'salmon-reina':      { nombre: 'Salmón reina',         desc: 'Salmón crocante y queso philadelphia, cubierto de mango, batata crocante y salsa de maracuyá.' },
    'salmon-reina-15':   { nombre: 'Salmón reina',         desc: 'Salmón crocante y queso philadelphia, cubierto de mango y batata crocante.' },
    'lango-limon':       { nombre: 'Lango limón',          desc: 'Langostino crocante y queso philadelphia, cubierto de verdeo y ralladura de limón.' },
    'lango-caviar':      { nombre: 'Lango caviar',         desc: 'Langostino hervido, queso philadelphia y palta, con caviar arriba.' },
    'smoked-avocado':    { nombre: 'Smoked avocado',       desc: 'Salmón ahumado, queso philadelphia y verdeo, cubierto de palta y salsa nikkei.' },
    'salmon-tropical':   { nombre: 'Salmón tropical',      desc: 'Salmón, queso philadelphia y palta, cubierto de mango y salsa de maracuyá.' },
    // Tamagochi: rolls de tortilla japonesa
    'tama-salmon':       { nombre: 'Salmón y verdeo',      desc: 'Tortilla japonesa con salmón, queso y verdeo.' },
    'tama-lango':        { nombre: 'Langostino y palta',   desc: 'Tortilla japonesa con langostino, queso y palta.' },
    'tama-batata':       { nombre: 'Salmón y batata',      desc: 'Tortilla japonesa con salmón, queso y palta, con batata crocante y salsa de maracuyá arriba.' },
  },

  secciones: [
    {
      id: 'entradas', titulo: 'Entradas', bajada: 'Para arrancar la mesa.',
      platos: [
        { nombre: 'Degustación de entradas', foto: 'entrada-compartir', precio: 15000, etiqueta: 'Para compartir',
          desc: '2 croquetas de salmón rebozadas en panko, 2 sashimis de salmón, 2 langostinos rebozados y 2 harumakis, con salsa teriyaki.' },
        { nombre: 'Langostinos rebozados', foto: 'langostinos', cantidad: '150 g', precio: 10000,
          desc: 'Rebozados en panko japonés, con salsa nikkei.' },
        { nombre: 'Rabas', foto: 'rabas', cantidad: '200 g', precio: 20500, desc: 'Tubo de calamar rebozado en panko japonés, con rodajas de limón.' },
        { nombre: 'Bastoncitos de pollo rebozados', foto: 'bastoncitos', cantidad: '150 g', precio: 10000, desc: 'Pollo rebozado estilo japonés, con salsa nikkei.' },
        { nombre: 'Harumakis', foto: 'harumakis', cantidad: 'x 2', precio: 4400, opciones: ['De carne', 'Vegetarianos'], desc: 'Empanaditas estilo japonés de carne o vegetarianas, con salsa teriyaki.' },
        { nombre: 'Croquetas de salmón', foto: 'croquetas-salmon', cantidad: 'x 2', precio: 3000, desc: 'De salmón especiado, con salsa teriyaki.' },
        { nombre: 'Croquetas de choclo', foto: 'croquetas', cantidad: 'x 2', precio: 3000, desc: 'Rebozadas en panko japonés, con salsa teriyaki.' },
      ],
    },
    {
      id: 'al-paso', titulo: 'Comida rápida', bajada: 'Para comer con la mano.',
      platos: [
        { nombre: 'Pancho sushi de salmón', precio: 16000, desc: 'Roll de arroz y alga nori relleno de queso philadelphia, salmón y palta, con salsa Buenos Aires.' },
        { nombre: 'Pancho sushi de langostino', foto: 'pancho-lango', precio: 16000, desc: 'Roll de arroz y alga nori relleno de queso philadelphia, langostino rebozado y palta, con salsa Buenos Aires.' },
        { nombre: 'Onigiri de salmón', foto: 'onigiri-salmon', precio: 5000, desc: 'Arroz de sushi relleno de salmón especiado, cubierto de sésamo mixto, con salsa teriyaki.' },
        { nombre: 'Onigiri de atún', foto: 'onigiri-atun', precio: 5000, desc: 'Arroz de sushi relleno de atún especiado, cubierto de sésamo mixto, con salsa teriyaki.' },
        { nombre: 'Onigiri veggie', foto: 'onigiri-veggie', precio: 5000, veggie: true, desc: 'Arroz de sushi relleno de queso, palta y mango, cubierto de sésamo mixto, con salsa teriyaki.' },
      ],
    },
    {
      id: 'combos', titulo: 'Combos', bajada: 'Todos van con wasabi y jengibre. Cada 15 piezas, incluyen un juego de palitos y una salsa de soja.',
      combos: [
        { familia: 'Clásicos', foto: 'combo-clasicos', bajada: 'Los de siempre, para todos.', tamanos: [
          { piezas: 15, precio: 22000, trae: [[5,'atun'],[5,'kanikama'],[5,'crunch-lango']] },
          { piezas: 32, precio: 37500, trae: [[6,'atun'],[6,'kanikama'],[6,'crunch-lango'],[6,'philadelphia'],[6,'salmon-cocido'],[2,'nigiri-salmon']] },
          { piezas: 42, precio: 44500, trae: [[6,'atun'],[6,'kanikama'],[6,'crunch-lango'],[6,'philadelphia'],[6,'salmon-cocido'],[6,'maki-blanco'],[2,'nigiri-salmon'],[2,'nigiri-blanca'],[2,'croqueta-salmon']] },
        ]},
        { familia: 'Salmón', foto: 'combo-salmon', bajada: 'Todo salmón, de punta a punta.', tamanos: [
          { piezas: 16, precio: 25000, trae: [[5,'philadelphia'],[5,'new-york'],[5,'salmon-crunch'],[1,'nigiri-salmon']] },
          { piezas: 32, precio: 47200, trae: [[5,'philadelphia'],[5,'new-york-phila'],[5,'new-york'],[5,'salmon-crunch'],[5,'smoked-salmon'],[5,'nori-furai'],[2,'nigiri-salmon']] },
          { piezas: 46, precio: 65000, trae: [[10,'new-york-phila'],[10,'new-york'],[10,'smoked-salmon'],[5,'salmon-crunch'],[5,'nori-furai'],[2,'nigiri-salmon'],[3,'sashimi'],[1,'geisha']] },
        ]},
        { familia: 'Crunch', foto: 'combo-crunch', bajada: 'Rebozados en panko, crocantes por fuera.', tamanos: [
          { piezas: 16, precio: 26500, trae: [[5,'salmon-crunch'],[5,'crunch-lango'],[5,'nori-furai'],[1,'nigiri-furai']] },
          { piezas: 22, precio: 33500, trae: [[5,'salmon-crunch'],[5,'crunch-lango'],[5,'nori-furai'],[2,'geisha-furai'],[2,'sashimi-furai'],[1,'nigiri-furai'],[2,'croqueta-salmon']] },
        ]},
        { familia: 'Veggie', foto: 'combo-veggie', bajada: 'Sin pescado ni mariscos.', veggie: true, tamanos: [
          { piezas: 16, precio: 19200, trae: [[5,'reina-veggie'],[5,'rabbit-veggie'],[5,'avocado-crunch'],[1,'nigiri-veggie']] },
          { piezas: 32, precio: 36500, trae: [[5,'reina-veggie'],[5,'rabbit-veggie'],[5,'avocado-crunch'],[5,'fiesta-veggie'],[5,'tropical-veggie'],[5,'palmito-veggie'],[2,'nigiri-tropical']] },
        ]},
        { familia: 'Especiales', foto: 'combo-especiales', bajada: 'Rolls con coberturas de la casa.', tamanos: [
          { piezas: 15, precio: 25900, trae: [[5,'lango-vip'],[5,'salmon-reina-15'],[5,'lango-limon']] },
          { piezas: 32, precio: 49500, trae: [[5,'lango-vip'],[5,'salmon-reina'],[5,'lango-limon'],[5,'lango-caviar'],[5,'smoked-avocado'],[5,'salmon-tropical'],[2,'nigiri-salmon']] },
          { piezas: 46, precio: 66900, trae: [[10,'lango-vip'],[10,'salmon-reina'],[10,'lango-caviar'],[10,'smoked-avocado'],[2,'geisha-tropical'],[2,'nigiri-salmon'],[2,'sashimi-flameado']] },
        ]},
        { familia: 'Tamagochi', foto: 'combo-tamagochi', bajada: 'Rolls de tortilla japonesa.', tamanos: [
          { piezas: 15, precio: 26700, trae: [[5,'tama-salmon'],[5,'tama-lango'],[5,'tama-batata']] },
        ]},
      ],
    },
    {
      // Rolls sueltos: el nombre y la descripción salen de `rolls`, arriba.
      id: 'rolls', titulo: 'Rolls', bajada: 'Porciones de 5 piezas, para armar tu propia tabla.',
      grupos: [
        { titulo: 'Clásicos',     precio: 8000, rolls: ['atun', 'kanikama', 'salmon-cocido', 'maki-blanco'] },
        { titulo: 'Salmón',       precio: 8500, rolls: ['new-york', 'new-york-phila', 'philadelphia', 'smoked-salmon'] },
        { titulo: 'Especiales',   precio: 8800, rolls: ['lango-vip', 'salmon-reina', 'lango-limon', 'lango-caviar', 'smoked-avocado', 'salmon-tropical'] },
        { titulo: 'Rebozados',    precio: 8500, rolls: ['crunch-lango', 'salmon-crunch', 'nori-furai'] },
        { titulo: 'Vegetarianos', precio: 7800, rolls: ['reina-veggie', 'rabbit-veggie', 'avocado-crunch', 'fiesta-veggie', 'tropical-veggie', 'palmito-veggie'] },
      ],
    },
    {
      id: 'nigiris', titulo: 'Nigiris, geishas y sashimis', corto: 'Nigiris y más', bajada: 'De salmón, con soja y wasabi.',
      // `porciones`: [piezas, precio]. Se suma de a la porción más chica y se cobra la mejor combinación (6 piezas = x 4 + x 2).
      platos: [
        { nombre: 'Nigiris', foto: 'nigiris', porciones: [[2, 5000], [4, 9500]], desc: 'Bases de arroz de sushi con láminas de salmón.' },
        { nombre: 'Geishas', foto: 'geishas', porciones: [[2, 5000], [4, 9500]], desc: 'Fetas de salmón rellenas de queso philadelphia y palta.' },
        { nombre: 'Sashimis', foto: 'sashimis', porciones: [[2, 5000], [4, 9500]], desc: 'Láminas de salmón crudo, sin arroz.' },
      ],
    },
    {
      id: 'poke', titulo: 'Poke bowls', bajada: 'Arroz de sushi en bowl.',
      platos: [
        { nombre: 'Poke de salmón', foto: 'poke-salmon', precio: 15500, desc: 'Salmón, queso philadelphia y palta, con sésamo y ciboulette.' },
        { nombre: 'Poke lango furai', foto: 'poke-lango', precio: 15500, desc: 'Langostino crocante, queso philadelphia y palta, con sésamo y ciboulette.' },
        { nombre: 'Poke de pollo teriyaki', precio: 15500, desc: 'Pollo teriyaki rebozado, queso philadelphia y palta, con sésamo y ciboulette.' },
        { nombre: 'Poke de atún', foto: 'poke-atun', precio: 14700, desc: 'Atún, verdeo, palta y queso philadelphia, con semillas y aceite de sésamo.' },
        { nombre: 'Poke vegetariano', foto: 'poke-veggie', precio: 14000, veggie: true, desc: 'Mango, palta, pepino, choclo y zanahoria, con sésamo y ciboulette.' },
        { nombre: 'Poke kani', precio: 14000, desc: 'Kanikama, queso philadelphia y palta, con sésamo y ciboulette.' },
      ],
    },
    {
      id: 'calientes', titulo: 'Platos calientes', bajada: 'Salteados al wok.',
      platos: [
        { nombre: 'Chow fan', foto: 'chow-fan', precio: 13000, opciones: ['Con cerdo', 'Con res', 'Con pollo'], desc: 'Arroz salteado con soja y salsa de ostras, zanahoria, morrón, cebolla, verdeo y la proteína que elijas: cerdo, res o pollo.' },
        { nombre: 'Chow mein', foto: 'chow-mein', precio: 13000, opciones: ['Con cerdo', 'Con res', 'Con pollo'], desc: 'Fideos salteados con soja y salsa de ostras, zanahoria, morrón, cebolla, verdeo y la proteína que elijas: cerdo, res o pollo.' },
        { nombre: 'Chow fan vegetariano', foto: 'chow-fan-veggie', precio: 12000, veggie: true, desc: 'Arroz salteado con soja, zanahoria, morrón, cebolla, verdeo y huevo.' },
        { nombre: 'Chow mein vegetariano', foto: 'chow-mein-veggie', precio: 12000, veggie: true, desc: 'Fideos salteados con soja, zanahoria, morrón, cebolla, verdeo y huevo.' },
      ],
    },
    {
      id: 'adicionales', titulo: 'Adicionales', bajada: 'Para sumar a lo que pidas.',
      compacta: true,
      platos: [
        { nombre: 'Salsa de soja', precio: 1000 },
        { nombre: 'Salsa teriyaki', precio: 1500 },
        { nombre: 'Salsa Buenos Aires', precio: 1500 },
        { nombre: 'Salsa nikkei', precio: 1500 },
        { nombre: 'Salsa de maracuyá', precio: 1500 },
        { nombre: 'Wasabi', precio: 1000 },
        { nombre: 'Jengibre', precio: 1000 },
      ],
    },
  ],
};
