// Control de la carta. Uso: node revisar.mjs
// Frena errores en carta.js y muestra qué cambió respecto de la versión publicada.
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';

const errores = [], avisos = [];
const mal = t => errores.push(t), ojo = t => avisos.push(t);
const leer = codigo => { const w = {}; vm.runInNewContext(codigo, { window: w }, { timeout: 2000 }); if (!w.CARTA) throw new Error('no define window.CARTA'); return JSON.parse(JSON.stringify(w.CARTA)); };
const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pesos = n => typeof n === 'number' ? '$ ' + n.toLocaleString('es-AR') : String(n);
const esFecha = f => typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f) && !isNaN(new Date(f + 'T12:00:00Z')) && new Date(f + 'T12:00:00Z').toISOString().slice(0, 10) === f;

const texto = readFileSync(new URL('./carta.js', import.meta.url), 'utf8');
let C;
try { C = leer(texto); } catch (e) { console.log('NO PUBLICAR. carta.js está mal escrito: ' + e.message); process.exit(1); }

const precio = (n, donde) => { if (!Number.isInteger(n) || n < 500 || n > 500000) mal(`${donde}: precio inválido (${n}). Va sin puntos ni comillas, por ejemplo 15500`); };
const stock = (v, donde) => { if (v !== undefined && v !== true && v !== false && !esFecha(v)) mal(`${donde}: sinStock va con true o con una fecha 'AAAA-MM-DD'`); };
const foto = (f, donde) => { if (f && !existsSync(new URL(`./assets/fotos/${f}.jpg`, import.meta.url))) mal(`${donde}: falta la foto assets/fotos/${f}.jpg`); };

// Aplana la carta en «nombre → datos» para revisar y comparar
function aplanar(c) {
  const m = new Map(), pon = (k, v) => { if (m.has(k)) m.get(k).repetido = true; else m.set(k, v); };
  for (const s of c.secciones || []) {
    for (const p of s.platos || []) pon(p.nombre, { precio: p.porciones ? p.porciones.map(([n, v]) => `x ${n} ${pesos(v)}`).join(', ') : p.precio, desc: p.desc, opciones: (p.opciones || []).join(', '), stock: p.sinStock, stockOpciones: JSON.stringify(p.opcionesSinStock || {}), cantidad: p.cantidad, veggie: !!p.veggie, foto: p.foto, etiqueta: p.etiqueta, seccion: s.titulo });
    for (const g of s.grupos || []) for (const id of g.rolls) pon(`Roll ${c.rolls[id]?.nombre ?? id}`, { precio: g.precio, desc: c.rolls[id]?.desc, stock: c.rolls[id]?.sinStock, veggie: !!c.rolls[id]?.veggie, seccion: g.titulo });
    for (const f of s.combos || []) for (const t of f.tamanos) pon(`Combo ${f.familia} x ${t.piezas}`, { precio: t.precio, trae: t.trae.map(([n, id]) => `${n} ${id}`).join(', '), stock: t.sinStock ?? f.sinStock, veggie: !!f.veggie, bajada: f.bajada, foto: f.foto });
  }
  for (const x of c.promo?.combos || []) pon(`Promo: Combo ${x.familia} x ${x.piezas}`, { precio: x.precio });
  return m;
}

try {
  const todo = aplanar(C), claves = new Map();
  for (const [n, v] of todo) if (v.repetido) mal(`«${n}» está repetido`);
  for (const s of C.secciones) {
    if (!s.id || !s.titulo) mal('hay una sección sin id o sin título');
    for (const p of s.platos || []) {
      if (!p.nombre) { mal(`hay un plato sin nombre en ${s.titulo}`); continue; }
      const k = slug(p.nombre); if (claves.has(k)) mal(`«${p.nombre}» choca con «${claves.get(k)}»`); claves.set(k, p.nombre);
      if (p.porciones) p.porciones.forEach(([n, v]) => { if (!Number.isInteger(n) || n < 1) mal(`${p.nombre}: cantidad de piezas inválida`); precio(v, `${p.nombre} x ${n}`); }); else precio(p.precio, p.nombre);
      if (!p.desc && !s.compacta) ojo(`${p.nombre} no tiene descripción`);
      foto(p.foto, p.nombre); stock(p.sinStock, p.nombre);
      for (const [o, v] of Object.entries(p.opcionesSinStock || {})) { if (!(p.opciones || []).includes(o)) mal(`${p.nombre}: la opción «${o}» no existe`); stock(v, `${p.nombre}, ${o}`); }
    }
    for (const g of s.grupos || []) { precio(g.precio, `Rolls ${g.titulo}`); for (const id of g.rolls) if (!C.rolls[id]) mal(`Rolls ${g.titulo}: no existe el roll «${id}»`); }
    for (const f of s.combos || []) {
      foto(f.foto, `Combo ${f.familia}`); stock(f.sinStock, `Combo ${f.familia}`);
      for (const t of f.tamanos) {
        const n = `Combo ${f.familia} x ${t.piezas}`; precio(t.precio, n); stock(t.sinStock, n);
        for (const [, id] of t.trae) if (!C.rolls[id]) mal(`${n}: no existe «${id}» en rolls`);
        const suma = t.trae.reduce((a, [q]) => a + q, 0); if (suma !== t.piezas) mal(`${n}: lo que trae suma ${suma} piezas`);
        if (f.veggie) for (const [, id] of t.trae) if (C.rolls[id] && !C.rolls[id].veggie && /salm|at[uú]n|langostino|kanikama|pesca|pollo|cerdo/i.test(`${C.rolls[id].nombre} ${C.rolls[id].desc || ''}`)) mal(`${n} es veggie y trae ${C.rolls[id].nombre}`);
      }
    }
  }
  for (const [id, r] of Object.entries(C.rolls)) stock(r.sinStock, `Roll ${r.nombre || id}`);
  const P = C.promo;
  if (P) {
    if (!esFecha(P.desde) || !esFecha(P.hasta) || P.desde > P.hasta) mal('promo: revisar las fechas desde y hasta');
    for (const x of P.combos) { const c = todo.get(`Combo ${x.familia} x ${x.piezas}`); precio(x.precio, `Promo ${x.familia} x ${x.piezas}`); if (!c) mal(`promo: no existe el Combo ${x.familia} x ${x.piezas}`); else if (x.precio >= c.precio) mal(`promo ${x.familia} x ${x.piezas}: ${pesos(x.precio)} no es menor que el precio regular, ${pesos(c.precio)}`); }
  }
  if (C.fiestas && (!esFecha(C.fiestas.hasta) || C.fiestas.dias.some(d => !esFecha(d.dia)))) mal('fiestas: hay una fecha mal escrita');
  if (!/^549\d{10}$/.test(C.pedidos?.whatsapp || '')) mal('el WhatsApp tiene que ser 549 y diez números, sin espacios');
  if ((C.cupones || []).length) mal('la carta no usa cupones: el archivo es público');
  for (const n of C.sugeridos || []) if (!claves.has(slug(n))) mal(`sugeridos: «${n}» no está en la carta`);
  const sinComentarios = JSON.stringify(C);
  if (/\d\s%/.test(sinComentarios)) mal('el % va pegado al número: 15%');
  if (/vegan/i.test(sinComentarios)) mal('dice «vegano»: no está confirmado, usar veggie o vegetariano');
  if (/"revisar":/.test(sinComentarios)) mal('quedó una nota interna («revisar»): sacarla, el archivo es público');

  // Qué cambió respecto de lo publicado
  let antes = null; const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], cwd: new URL('.', import.meta.url) });
  for (const ref of ['origin/main', 'main', 'HEAD']) { try { antes = { ref, c: leer(git('show', `${ref}:carta.js`)) }; break; } catch {} }
  if (antes) {
    const v = aplanar(antes.c), L = [], que = { precio: 'precio', desc: 'descripción', opciones: 'opciones', stock: 'sin stock', stockOpciones: 'opciones sin stock', cantidad: 'cantidad', veggie: 'veggie', foto: 'foto', etiqueta: 'etiqueta', seccion: 'sección', trae: 'qué trae', bajada: 'bajada' };
    for (const [n, x] of todo) {
      const y = v.get(n); if (!y) { L.push(`+ nuevo: ${n}, ${pesos(x.precio)}`); continue; }
      for (const k in que) if (x[k] !== y[k]) { const f = k === 'precio' ? pesos : z => z === undefined ? 'no' : z === true ? 'sí' : z === false ? 'no' : z; L.push(`~ ${n}, ${que[k]}: ${f(y[k])} → ${f(x[k])}`); if (k === 'precio' && typeof x[k] === 'number' && typeof y[k] === 'number' && Math.abs(x[k] / y[k] - 1) > .3) ojo(`${n}: el precio cambia más de 30%. Confirmalo`); }
    }
    for (const n of v.keys()) if (!todo.has(n)) L.push(`- se saca: ${n}`);
    for (const k of ['pedidos', 'instagram', 'fiestas', 'cupones', 'entregas', 'pagos', 'senaEfectivo', 'sugeridos', 'moneda']) if (JSON.stringify(C[k]) !== JSON.stringify(antes.c[k])) L.push(`~ cambió «${k}»`);
    const pr = c => JSON.stringify({ ...c.promo, combos: 0 }); if (pr(C) !== pr(antes.c)) L.push('~ cambió la promo (nombre, título, fechas o si está activa)');
    console.log(`CAMBIOS respecto de ${antes.ref}:\n` + (L.length ? L.join('\n') : 'ninguno')); 
    try { const otros = git('diff', '--name-only', antes.ref).split('\n').filter(f => f && f !== 'carta.js' && !f.startsWith('assets/fotos/')); if (otros.length) ojo('también cambiaron otros archivos: ' + otros.join(', ')); } catch {}
  } else ojo('no se pudo comparar con la versión publicada');
} catch (e) { mal('la carta quedó incompleta: ' + e.message); }

if (avisos.length) console.log('\nREVISAR:\n- ' + avisos.join('\n- '));
if (errores.length) { console.log('\nNO PUBLICAR:\n- ' + errores.join('\n- ')); process.exit(1); }
console.log('\nLa carta está bien escrita.');
