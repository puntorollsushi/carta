// Carta de PuntoRoll Sushi · datos.
// Para cambiar un precio, un nombre o una descripción, editá solo este archivo.
// Fuente: "Carta Punto Roll.pdf", recibida el 03/12/2026 (copia en fuente-carta-recibida.pdf).
// `revisar` va siempre en la misma línea del plato. Deja una nota que solo se ve en modo revisión (index.html?revision). Borrala cuando la dueña confirme.

window.CARTA = {
  moneda: '$',

  // Pedidos por WhatsApp. Número indicado por Debra el 03/12/2026. Solo dígitos, con 549 adelante.
  pedidos: { whatsapp: '5491168317706', saludo: 'Hola PuntoRoll, quiero hacer este pedido:' },
  // Fotos: archivos en assets/fotos/ (sin extensión .jpg). Son de banco: la carta las marca como ilustrativas. Créditos en FOTOS.md.
  instagram: { usuario: '@punto.rollsushi', url: 'https://www.instagram.com/punto.rollsushi/' },

  // Cada roll se define una vez y los combos lo nombran por su clave.
  rolls: {
    'atun':              { nombre: 'Atún',                 desc: 'Atún y palta, cubierto de sésamo mixto.' },
    'kanikama':          { nombre: 'Kanikama',             desc: 'Kanikama, queso philadelphia y palta, cubierto de sésamo mixto.' },
    'crunch-lango':      { nombre: 'Crunch lango',         desc: 'Langostino, queso philadelphia y palta, rebozado en panko.' },
    'philadelphia':      { nombre: 'Philadelphia',         desc: 'Salmón y queso philadelphia, cubierto de sésamo mixto.' },
    'rill-salmon':       { nombre: 'Rill salmón',          desc: 'Salmón cocido, cubierto de batata frita, con salsa de maracuyá.' },
    'maki-white':        { nombre: 'Maki white',           desc: 'Maki de pesca blanca, queso y palta.' },
    'new-york':          { nombre: 'New York',             desc: 'Salmón y palta, cubierto de sésamo mixto.' },
    'new-york-phila':    { nombre: 'New York phila',       desc: 'Salmón, queso philadelphia y palta, cubierto de sésamo mixto.' },
    'salmon-crunch':     { nombre: 'Salmón crunch',        desc: 'Salmón, queso philadelphia y palta, rebozado en panko.' },
    'smoked-salmon':     { nombre: 'Smoked salmón',        desc: 'Salmón ahumado, queso philadelphia y palta, cubierto de sésamo.' },
    'nori-furai':        { nombre: 'Nori furai',           desc: 'Sin arroz: salmón, queso philadelphia y palta en alga nori, rebozado en panko, con hilos de batata crocante y salsa de maracuyá.' },
    'nigiri-salmon':     { nombre: 'Nigiri de salmón',     desc: 'Bocado de arroz con salmón arriba.' },
    'nigiri-blanca':     { nombre: 'Nigiri de pesca blanca', desc: 'Bocado de arroz con pesca blanca arriba.' },
    'nigiri-furai':      { nombre: 'Nigiri furai',         desc: 'Nigiri de salmón rebozado en panko.' },
    'sashimi':           { nombre: 'Sashimi',              desc: 'Lámina de pescado, sin arroz.' },
    'sashimi-furai':     { nombre: 'Sashimi furai',        desc: 'Sashimi rebozado en panko.' },
    'sashimi-flameado':  { nombre: 'Sashimi de salmón flameado', desc: 'Lámina de salmón flameado, sin arroz.' },
    'geisha':            { nombre: 'Geisha',               desc: '' },
    'geisha-furai':      { nombre: 'Geisha furai',         desc: 'Geisha rebozada en panko.' },
    'geisha-tropical':   { nombre: 'Geisha tropical',      desc: 'Mango y palta, con batata y salsa de maracuyá.' },
    'croqueta-salmon':   { nombre: 'Croqueta de salmón cocido', desc: '' },
    'harumaki':          { nombre: 'Harumaki',             desc: 'Empanadita estilo japonés.' },
    // Veggie
    'reina-veggie':      { nombre: 'Reina veggie',         desc: 'Queso philadelphia y palta, con mango arriba y salsa de maracuyá.' },
    'avocado-veggie':    { nombre: 'Avocado veggie',       desc: 'Queso philadelphia y palta, con mango arriba y salsa de maracuyá.' },
    'rabbit-veggie':     { nombre: 'Rabbit veggie',        desc: 'Queso philadelphia y zanahoria, con palta arriba y salsa teriyaki.' },
    'reina-crunch':      { nombre: 'Reina crunch veggie',  desc: 'Queso philadelphia y palta, rebozado en panko.' },
    'avocado-crunch':    { nombre: 'Avocado crunch veggie', desc: 'Queso philadelphia y palta, rebozado en panko.' },
    'party-veggie':      { nombre: 'Party veggie',         desc: 'Queso philadelphia, pepino, zanahoria y palta, cubierto de sésamo mixto.' },
    'tropical-veggie':   { nombre: 'Tropical veggie',      desc: 'Mango, pepino y palta, cubierto de verdeo.' },
    'palmito-veggie':    { nombre: 'Palmito veggie',       desc: 'Palmito y queso, con mango, batata crocante y salsa de maracuyá arriba.' },
    'nigiri-veggie':     { nombre: 'Nigiri veggie',        desc: 'Bocado de arroz con palta arriba.' },
    'nigiri-tropical':   { nombre: 'Nigiri tropical veggie', desc: 'Bocado de arroz con palta y salsa de maracuyá.' },
    // Especiales
    'lango-vip':         { nombre: 'Lango vip',            desc: 'Langostino, queso philadelphia y palta, cubierto de salmón flameado y caramelizado.' },
    'salmon-reina':      { nombre: 'Salmón reina',         desc: 'Salmón crocante y queso philadelphia, cubierto de mango y batata crocante.' },
    'lango-limon':       { nombre: 'Lango limón',          desc: 'Langostino crocante y queso philadelphia, cubierto de verdeo y ralladura de limón.' },
    'lango-avocado':     { nombre: 'Lango avocado',        desc: 'Langostino hervido, queso philadelphia y palta, cubierto de palta, con salsa Buenos Aires.' },
    'smoked-avocado':    { nombre: 'Salmón smoked avocado', desc: 'Salmón ahumado, queso philadelphia y verdeo, cubierto de palta y criollita.' },
    'salmon-tropical':   { nombre: 'Salmón tropical',      desc: 'Salmón, queso philadelphia y palta, cubierto de mango y salsa de maracuyá.' },
  },

  secciones: [
    {
      id: 'entradas', titulo: 'Entradas', bajada: 'Para arrancar la mesa.',
      platos: [
        { nombre: 'Degustación de entradas', foto: 'entrada-compartir', precio: 15000, etiqueta: 'Para compartir',
          desc: '2 croquetas de salmón, 2 croquetas de choclo, 2 langostinos rebozados y 2 harumakis, con salsa teriyaki.' },
        { nombre: 'Langostinos rebozados', foto: 'langostinos', cantidad: '150 g', precio: 9999,
          desc: 'Rebozados en panko japonés, con salsa nikkei.' },
        { nombre: 'Rabas', foto: 'rabas', cantidad: '200 g', precio: 20500, desc: 'Tubo de calamar rebozado en panko japonés, con rodajas de limón.' },
        { nombre: 'Bastoncitos de pollo rebozados', cantidad: '150 g', precio: 10000, desc: 'Pollo rebozado estilo japonés, con salsa nikkei.' },
        { nombre: 'Harumakis', foto: 'harumakis', cantidad: 'x 2', precio: 3800, opciones: ['De carne', 'Vegetarianos'], desc: 'Empanaditas estilo japonés de carne o vegetarianas, con salsa teriyaki.' },
        { nombre: 'Croquetas de salmón', cantidad: 'x 2', precio: 3000, desc: 'De salmón especiado, con salsa teriyaki.' },
        { nombre: 'Croquetas de choclo', foto: 'croquetas', cantidad: 'x 2', precio: 3000, desc: 'Rebozadas en panko japonés.' },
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
      id: 'combos', titulo: 'Combos', bajada: 'Elegí la familia y el tamaño. Tocá "Ver qué trae" para conocer cada roll.',
      combos: [
        { familia: 'Clásicos', foto: 'combo-clasicos', bajada: 'Los de siempre, para todos.', tamanos: [
          { piezas: 15, precio: 22000, trae: [[5,'atun'],[5,'kanikama'],[5,'crunch-lango']] },
          { piezas: 32, precio: 37500, trae: [[6,'atun'],[6,'kanikama'],[6,'crunch-lango'],[6,'philadelphia'],[6,'rill-salmon'],[2,'nigiri-salmon']] },
          { piezas: 42, precio: 44500, trae: [[6,'atun'],[6,'kanikama'],[6,'crunch-lango'],[6,'philadelphia'],[6,'rill-salmon'],[6,'maki-white'],[2,'nigiri-salmon'],[2,'nigiri-blanca'],[2,'croqueta-salmon'],[2,'harumaki']] },
        ]},
        { familia: 'Salmón', foto: 'combo-salmon', bajada: 'Todo salmón, de punta a punta.', tamanos: [
          { piezas: 16, precio: 25000, trae: [[5,'philadelphia'],[5,'new-york'],[5,'salmon-crunch'],[1,'nigiri-salmon']] },
          { piezas: 32, precio: 47200, trae: [[5,'philadelphia'],[5,'new-york-phila'],[5,'new-york'],[5,'salmon-crunch'],[5,'smoked-salmon'],[5,'nori-furai'],[2,'nigiri-salmon']] },
          { piezas: 46, precio: 65000, trae: [[10,'new-york-phila'],[10,'new-york'],[10,'smoked-salmon'],[5,'salmon-crunch'],[5,'nori-furai'],[2,'nigiri-salmon'],[3,'sashimi'],[1,'geisha']] },
        ]},
        { familia: 'Crunch', bajada: 'Rebozados en panko, crocantes por fuera.', tamanos: [
          { piezas: 16, precio: 26500, trae: [[5,'salmon-crunch'],[5,'crunch-lango'],[5,'nori-furai'],[1,'nigiri-furai']] },
          { piezas: 22, precio: 33500, trae: [[5,'salmon-crunch'],[5,'crunch-lango'],[5,'nori-furai'],[2,'geisha-furai'],[2,'sashimi-furai'],[1,'nigiri-furai'],[2,'croqueta-salmon']] },
        ]},
        { familia: 'Veggie', foto: 'combo-veggie', bajada: 'Sin pescado ni mariscos.', veggie: true, tamanos: [
          { piezas: 16, precio: 20000, trae: [[5,'reina-veggie'],[5,'rabbit-veggie'],[5,'reina-crunch'],[1,'nigiri-veggie']] },
          { piezas: 25, precio: 30500, trae: [[5,'avocado-veggie'],[5,'rabbit-veggie'],[5,'avocado-crunch'],[5,'party-veggie'],[5,'tropical-veggie']] },
          { piezas: 32, precio: 36500, trae: [[5,'avocado-veggie'],[5,'rabbit-veggie'],[5,'avocado-crunch'],[5,'party-veggie'],[5,'tropical-veggie'],[5,'palmito-veggie'],[2,'nigiri-tropical']] },
        ]},
        { familia: 'Especiales', foto: 'combo-especiales', bajada: 'Rolls con coberturas de la casa.', tamanos: [
          { piezas: 15, precio: 25900, trae: [[5,'lango-vip'],[5,'salmon-reina'],[5,'lango-limon']] },
          { piezas: 32, precio: 50000, trae: [[5,'lango-vip'],[5,'salmon-reina'],[5,'lango-limon'],[5,'lango-avocado'],[5,'smoked-avocado'],[5,'salmon-tropical'],[2,'nigiri-salmon']] },
          { piezas: 46, precio: 66900, trae: [[10,'lango-vip'],[10,'salmon-reina'],[10,'lango-avocado'],[10,'smoked-avocado'],[2,'geisha-tropical'],[2,'nigiri-salmon'],[2,'sashimi-flameado']] },
        ]},
      ],
    },
    {
      id: 'poke', titulo: 'Poke bowls', bajada: 'Arroz de sushi en bowl.',
      platos: [
        { nombre: 'Poke de salmón', foto: 'poke-salmon', precio: 15500, desc: 'Salmón, queso philadelphia y palta, con sésamo y ciboulette.' },
        { nombre: 'Poke lango furai', foto: 'poke-lango', precio: 15500, desc: 'Langostino crocante, queso philadelphia y palta, con sésamo y ciboulette.' },
        { nombre: 'Poke de atún', foto: 'poke-atun', precio: 14700, desc: 'Atún, verdeo, palta y queso philadelphia, con semillas y aceite de sésamo.' },
        { nombre: 'Poke vegetariano', foto: 'poke-veggie', precio: 14000, veggie: true, desc: 'Mango, palta, pepino y zanahoria, con sésamo y ciboulette.' },
      ],
    },
    {
      id: 'calientes', titulo: 'Platos calientes', bajada: 'Salteados al wok.',
      platos: [
        { nombre: 'Chow fan', foto: 'chow-fan', precio: 13000, pista: 'Contanos qué proteína querés.', desc: 'Arroz salteado con soja y salsa de ostras, zanahoria, morrón, cebolla, verdeo y la proteína que elijas.' },
        { nombre: 'Chow mein', foto: 'chow-mein', precio: 13000, pista: 'Contanos qué proteína querés.', desc: 'Fideos salteados con soja y salsa de ostras, zanahoria, morrón, cebolla, verdeo y la proteína que elijas.' },
        { nombre: 'Chow fan vegetariano', precio: 12000, desc: 'Arroz salteado con soja, zanahoria, morrón, cebolla, verdeo y huevo.' },
        { nombre: 'Chow mein vegetariano', foto: 'chow-mein-veggie', precio: 12000, desc: 'Fideos salteados con soja, zanahoria, morrón, cebolla, verdeo y huevo.' },
      ],
    },
  ],
};
