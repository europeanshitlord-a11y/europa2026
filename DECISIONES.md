# Log de decisiones técnicas

Por qué las cosas son como son. Sirve para no volver a discutir lo ya discutido
ni "arreglar" algo que estaba bien a propósito.

---

## La anon key no está en el código — es intencional

**Decisión:** la URL y la anon key de Supabase se cargan desde un modal de setup
y se guardan en `localStorage` por dispositivo. No están hardcodeadas en el HTML.

**Por qué:** el repo es público. Aunque la anon key es una clave *pública* por diseño
(está pensada para exponerse en el cliente y protegerse con RLS), mantenerla fuera del
repo evita que quede indexada, permite rotarla sin redeploy, y hace que cada dispositivo
se configure una sola vez.

**No "arreglar" esto** metiendo la key en el código. Está así a propósito.

---

## `.maybeSingle()` en vez de `.single()`

**Bug encontrado:** `loadPresupuesto()` usaba `.single()`. Cuando la tabla `presupuesto`
estaba vacía, `.single()` **tira error** en vez de devolver `null` — el catch se comía
el error y el presupuesto volvía silenciosamente al default de 3500 en cada refresh.

**Regla:** en cualquier query que legítimamente pueda devolver 0 filas, usar
`.maybeSingle()`. Reservar `.single()` solo para cuando la ausencia de fila *es* un error.

---

## Presupuesto: tabla, no constante

**Antes:** el presupuesto estaba hardcodeado en el JS y también leído de la DB en
otro lado → los dos números no coincidían.

**Ahora:** fuente única de verdad en la tabla `presupuesto` (fila única, `id=1`).
La card del home lee de ahí.

---

## Mapas: Google My Maps, no Leaflet

**Explorado y descartado:** Leaflet + GeoJSON embebido.

**Elegido:** 3 iframes de Google My Maps con IDs propios:
`Italia-Eslovenia`, `Austria-Checa`, `Hungría-Alemania-Italia`.

**Limitación conocida:** Google My Maps **ignora las directivas de color del KML**.
No se puede asignar un color por país programáticamente — hay que pintarlas a mano,
capa por capa, desde la interfaz de My Maps. Se generaron 8 KML (uno por país) para
importar manualmente.

---

## Un archivo → varios archivos

**Antes:** todo en `index.html` (3462 líneas, ~192 KB).

**Ahora:** separado en `index.html` + `styles.css` + 4 archivos JS por responsabilidad.

**Por qué:** a ese tamaño se volvía difícil de navegar y de mergear. La separación
también aísla la capa de datos (`data-supabase.js`), que es lo único que habría que
tocar si algún día se cambia de backend.

**Cómo se hizo:** corte literal por líneas, sin reescribir una sola línea de lógica.
Se verificó con un diff de reconstrucción: los archivos concatenados dan el original
byte por byte.

**No se migró a módulos ES** (`import`/`export`) porque obligaría a reescribir todas
las referencias globales y rompería los `onclick="foo()"` inline del HTML. Los classic
scripts comparten scope global, así que el corte fue seguro. El costo es que
**el orden de los `<script>` importa** — está documentado en el README.

---

## Sin build step

No hay npm, ni bundler, ni transpilador. Se edita y se pushea. Netlify sirve los
archivos tal cual.

**Trade-off aceptado:** sin minificación ni cache-busting por hash. Por eso
`netlify.toml` fuerza `must-revalidate` en JS y CSS — si no, los cambios tardarían
en verse por caché del navegador.

---

## Vuelos LATAM confirmados (verificados contra el itinerario oficial)

**Ida — Mar 22/09/2026** · total 17h25
- `LA8193` AEP 11:45 → GRU 14:25 · 2h40 · A320
- Escala GRU 3h30
- `LA8120` GRU 17:55 → FCO **10:10** (+1) · 11h15 · B773

**Vuelta — Vie 23/10/2026** · total 25h20
- `LA8121` FCO 13:05 → GRU 20:05 · 12h · B773
- ⚠️ Escala **nocturna** GRU 10h15 (23/10 20:05 → 24/10 06:20)
- `LA8032` GRU 06:20 → AEP 09:25 · 3h05 · A320

Todo operado por LATAM Brasil.

**Corrección aplicada:** la app decía llegada a Roma 10:15; el valor real es **10:10**.
Verificado con aritmética de husos: GRU 17:55 (UTC−3) + 11h15 = 05:10 SP = 10:10 Roma (CEST,
UTC+2). Cierra exacto con las 17h25 que declara LATAM.

**La escala larga de la vuelta no es un error de carga.** Son 10h15 reales de noche en
Guarulhos. Por eso LATAM muestra "1 día" de duración total.

---

## Pendiente / a revisar

- [ ] **Choque D34/D35/D36 — traslado Núremberg → Roma. SIN RESOLVER.**
  D36 ya quedó corregido a 23/10 (día real del vuelo de vuelta, sale FCO 13:05).
  Pero D35 sigue diciendo "vuelo NUE→FCO, **noche en Roma**" también el 23/10 —
  las dos cosas no entran el mismo día. Para tomar el LATAM de las 13:05 hay que
  estar en Roma la mañana del 23, o sea volar desde Núremberg el **jueves 22 a la tarde**.
  El costo es que D34 (22/10) hoy es día de familia en Aurach + Rothenburg.
  Opciones evaluadas: (a) volar el 22 a la tarde — seguro, recorta el día familiar;
  (b) volar temprano el 23 — arriesgado, un atraso hace perder el intercontinental.
  **Decisión postergada a pedido de Seba. D34 y D35 quedan intactos hasta que defina.**

- [ ] **Escala nocturna de 10h15 en GRU (vuelta).** Definir dónde pasarla:
  sala VIP, hotel day-use en el aeropuerto, o terminal. Llegada 23/10 20:05,
  salida 24/10 06:20.

- [ ] **El SQL embebido en la app está desactualizado y es destructivo.**
  El botón de "script SQL" dentro de `app_core.js` muestra una versión vieja que
  incluye `drop table if exists reservas cascade` (y lo mismo para `lugar_notas`,
  `lugares_custom`, `lugares_borrados`, `fechas_custom`). Si alguien lo copia y lo
  corre, **borra datos**. Debería reemplazarse por el contenido de `supabase_setup.sql`,
  que es idempotente y no destructivo.
