# Europa 2026 🇮🇹🇸🇮🇦🇹🇨🇿🇭🇺🇩🇪

App de gestión de viaje: itinerario de 36 días por 8 países (22/09 → 24/10/2026),
con tracking de gastos estilo Tricount, reservas con adjuntos, equipaje, mapas y clima.

**Producción:** https://europa-2026-br0.netlify.app

---

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | HTML + CSS + JavaScript vanilla (sin framework, sin build step) |
| Backend | Supabase (PostgreSQL + Storage) |
| Hosting | Netlify (deploy automático desde `main`) |
| Cotización | [exchangerate-api.com](https://exchangerate-api.com) (EUR/USD en vivo) |
| Mapas | Google My Maps (3 iframes embebidos) |

---

## Estructura de archivos

```
├── index.html              → Markup: tabs, modales, contenedores
├── styles.css              → Todos los estilos (design tokens en :root)
├── data-viaje.js           → window.VIAJE: itinerario completo (36 días)
├── supabase-client.js      → Conexión, credenciales, helper LS (localStorage)
├── data-supabase.js        → Capa de datos pura: get/set/add/update/delete
├── app_core.js             → Render, estado global, eventos, init
├── supabase_setup.sql      → Script maestro idempotente del backend
├── netlify.toml            → Config de deploy + headers
├── .gitignore
├── DECISIONES.md           → Log de decisiones técnicas y por qués
└── .github/workflows/
    └── keep-alive.yml      → Ping cada 3 días para que Supabase no se pause
```

### Orden de carga (importa)

Los scripts son *classic scripts*, no módulos ES. Comparten el scope global,
así que **el orden en `index.html` es obligatorio**:

```
data-viaje.js  →  supabase-client.js  →  data-supabase.js  →  app_core.js
```

- `supabase-client.js` declara `sb`, `usingSupabase` y `LS`, que `data-supabase.js` usa.
- `app_core.js` va último porque su última línea es `tryAutoConnect()`, el arranque.
- Los scripts van al final del `<body>`, así que el DOM ya existe cuando corren.

---

## Setup

### 1. Backend (Supabase)

1. Crear un proyecto en [supabase.com](https://supabase.com).
2. Ir a **SQL Editor** → pegar y correr `supabase_setup.sql` completo.
3. Verificar que la consulta final devuelva `tablas=11, buckets=1`.

### 2. Credenciales (por dispositivo)

**La anon key NO está hardcodeada en el código** — es intencional.
Al abrir la app por primera vez en un dispositivo aparece un modal pidiendo:

- **URL del proyecto**: `https://xxxxx.supabase.co`
- **Anon key**: la clave pública (`Settings → API → anon public`)

Se guardan en `localStorage` de ese dispositivo. Cada celular/compu se configura una vez.

> Si le das "Saltar", la app funciona igual pero guardando solo en `localStorage`
> local, sin sincronizar entre dispositivos.

### 3. Keep-alive (opcional pero recomendado)

Supabase free pausa proyectos tras ~7 días sin actividad. Para evitarlo,
cargá estos secrets en GitHub (**Settings → Secrets and variables → Actions**):

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

El workflow corre solo cada 3 días.

### 4. Local

No hay build. Con abrir `index.html` alcanza, aunque conviene servirlo:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

---

## Base de datos

11 tablas, todas con RLS habilitado y policy abierta (`public_all`), más grants a `anon`.

| Tabla | Para qué |
|---|---|
| `tachados` | Check de lugares ya visitados |
| `notas` | Nota libre por día |
| `lugar_notas` | Comentario por lugar puntual |
| `lugares_custom` | Lugares agregados a mano |
| `lugares_borrados` | Marca de "ocultar" sobre lugares del itinerario base |
| `lugares_orden` | Orden drag & drop de lugares dentro de un día |
| `fechas_custom` | Override de fecha / día de semana |
| `gastos` | Tracking Tricount (moneda, quién pagó, si es compartido, liquidado) |
| `equipaje` | Checklist de valijas |
| `reservas` | Vuelos, hoteles, trenes + archivo adjunto |
| `presupuesto` | Fila única (`id=1`) con el presupuesto global |

**Storage:** bucket público `reservas-archivos` para PDFs e imágenes de reservas.

---

## Modelo de gastos (Tricount)

Cada gasto tiene:

- `monto` + `moneda` (EUR o USD, se convierte en vivo)
- `pagado_por` → `Seba` o `Villi`
- `compartido` → `true` (50/50) o `false` (personal)
- `liquidado` → permite saldar sin borrar el registro

El panel de balance calcula quién le debe a quién sobre los gastos **no liquidados**.

---

## Convenciones

- **Siempre `.maybeSingle()`, nunca `.single()`** en queries que pueden no devolver filas.
  `.single()` tira error con 0 resultados. Ver `DECISIONES.md`.
- El SQL se mantiene **idempotente**: `if not exists`, `add column if not exists`,
  `drop policy if exists` antes de cada `create policy`.
- Un cambio de fecha en el itinerario **cascadea** a los días siguientes: recalcular.
