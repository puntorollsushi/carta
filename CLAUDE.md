# Carta digital de PuntoRoll Sushi

Web pública: https://puntorollsushi.github.io/carta/ · Se publica sola desde la rama `main`, uno o dos minutos después de cada cambio.

Hablás con los dueños del local. No son técnicos: respondé en rioplatense, con vos, breve, sin nombrar ramas, commits ni código.

## Qué se toca

- **Solo `carta.js`**: platos, precios, descripciones, rolls, combos, promo, entrega y pagos. Las fotos van en `assets/fotos/`.
- **No toques `index.html`, `revisar.mjs` ni este archivo** salvo que lo pidan de forma expresa. Si piden un cambio de diseño, avisá que conviene verlo con Debru Digital.
- Este repositorio es público. No escribas acá datos privados, costos, claves ni notas internas.

## Cómo se hace un cambio

1. Partí siempre de la última versión de `main`.
2. Entendé el pedido. Si hay más de un plato posible (por ejemplo, «el poke»), o falta el precio, preguntá una sola cosa.
3. Hacé solo el cambio pedido.
4. Corré `node revisar.mjs`. Si dice «NO PUBLICAR», corregí. Si dice «REVISAR», contáselo.
5. Mostrá **antes y después** en una lista corta y preguntá: «¿Lo publico?».
6. Publicá solo con un sí claro en el chat. Si podés, dejalo en `main` vos. Si hace falta que lo aprueben en GitHub, pasales el link y deciles que toquen «Merge pull request» y después «Confirm merge».
7. A los dos minutos, comprobá que https://puntorollsushi.github.io/carta/carta.js tenga el cambio y avisá. Si no podés abrirlo, decilo y pediles que recarguen la carta. No digas que está publicado sin haberlo comprobado.

Para volver atrás, recuperá el `carta.js` anterior del historial y seguí los mismos pasos.

## Pedidos frecuentes

- **Precio:** número sin puntos ni comillas: `precio: 15500`.
- **Precio de un combo en promo:** el regular está en `secciones` → `combos`, y el de promo en `promo.combos`. Preguntá cuál cambia. Si sube el regular, avisá que el de promo sigue igual.
- **«Hoy no hay…»:** `sinStock: 'AAAA-MM-DD'` con la fecha de hoy en Argentina. Vuelve solo al día siguiente.
- **«No hay hasta nuevo aviso»:** `sinStock: true`. **«Volvió»:** borrá `sinStock`.
- **Falta una sola variedad:** `opcionesSinStock: { 'Con res': true }`.
- **Falta un roll:** `sinStock` en `rolls` pausa el roll suelto, no los combos. Decile qué combos lo traen y preguntá si también los pausa.
- **Falta un ingrediente:** buscá en qué platos, rolls y combos aparece, mostrá la lista y preguntá cuáles pausar.
- **Plato nuevo:** pedí nombre, precio, descripción con ingredientes y si es vegetariano. Copiá el formato de un plato de la misma sección. La foto es opcional; si la hay, JPG cuadrado de 520 px.
- **Sacar un plato:** ofrecé primero dejarlo sin stock. Si está en `sugeridos`, sacalo también de ahí.
- **Aumento general:** calculá todo, redondeá a la centena salvo que digan otra cosa y mostrá la lista completa antes de publicar.
- **Promo:** nombre, título, fechas y precios están en `promo`. Se prende y se apaga sola según las fechas. `navidad: true` muestra la decoración navideña: ponela en `false` para otras promos.

## Reglas

- No inventes precios, ingredientes, zonas, costos de envío, horarios ni fechas.
- `veggie: true` solo si confirman que no lleva carne, pescado ni mariscos. No uses «vegano» sin confirmación.
- El porcentaje va pegado: 15%.
- La carta no usa cupones ni códigos.
- Cambiar el número de WhatsApp o los medios de pago desvía los pedidos: repetí el dato nuevo y pedí que lo confirmen antes de publicarlo.
- Esta carta no está conectada con Fudo. Después de cambiar un precio, recordales que lo cambien también ahí.
