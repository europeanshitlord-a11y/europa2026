# Guía de subida — reestructuración Alemania (16/10 → 24/10)

Seguí el orden exacto. Cada paso dice dónde hacerlo y cómo confirmar que salió bien.

---

## 0. Antes de arrancar

Hacé un respaldo rápido de la base por las dudas: en Supabase, **Database → Backups**,
o simplemente exportá las tablas `notas`, `tachados`, `lugar_notas` desde el
**Table Editor** (ícono de export CSV). 2 minutos, cero riesgo.

---

## 1. SUPABASE — correr la migración de datos

**Dónde:** tu proyecto Supabase → **SQL Editor** → *New query*

**Qué correr:** el contenido completo de `migracion_alemania.sql`

Este script reasigna tus notas y check-marks a los nuevos números de día
(por ejemplo, lo que tenías anotado en el viejo D29 "Berlín histórico" ahora
vive en el D31). Está envuelto en `begin` / `commit`: si algo falla a mitad de
camino, no se aplica nada — no hay estado intermedio roto.

**Antes de correr**, fijate esta sección cerca del final del archivo:

```sql
-- delete from notas where dia in (31, 35);
-- delete from tachados    where id like '31::%' or id like '35::%';
-- delete from lugar_notas where id like '31::%' or id like '35::%';
```

Son los días que **ya no existen** (el viejo Potsdam y el viejo "Núremberg→Roma").
Están comentados a propósito. Si tenías algo escrito ahí que te importa, andá al
Table Editor y mirá antes de decidir si las borrás.

**Correr:** pegá el script completo → *Run*.

**Verificar:** al final del archivo hay, comentadas, dos consultas de chequeo:

```sql
select dia, left(nota, 40) from notas order by dia;
select id from tachados order by id;
```

Descomentalas y corrélas aparte para confirmar que tus notas quedaron en los
días correctos.

> Este script **no toca la estructura** de las tablas — no hace falta correr
> `supabase_setup.sql` de nuevo. Ese solo se usa una vez, al crear el proyecto,
> o si en algún momento agregás una tabla nueva.

---

## 2. GITHUB — subir el código

**Dónde:** tu repo (el mismo donde subiste la estructura modular la vez pasada)

Reemplazá estos dos archivos (son los únicos que cambiaron):

- `data-viaje.js`
- `app_core.js`

Y sumá este, que es nuevo y **queda en el repo como referencia futura** (no hace
falta correrlo de nuevo salvo que reestructures otra parte del viaje):

- `migracion_alemania.sql`

```bash
git add data-viaje.js app_core.js migracion_alemania.sql
git commit -m "Reestructura Alemania: Praga->Aurach->Berlin, corrige vuelos LATAM"
git push
```

Si preferís hacerlo desde la web de GitHub: entrá a cada archivo → ícono de
lápiz (editar) → pegar el contenido nuevo → *Commit changes* directo a `main`.

---

## 3. NETLIFY — nada que correr, se dispara solo

**Dónde:** no hace falta que toques nada ahí.

Netlify ya está enganchado a tu repo (`europa-2026-br0.netlify.app`), así que
el `git push` del paso 2 dispara el deploy automáticamente. Andá a la pestaña
**Deploys** de tu sitio en Netlify y esperá a que diga *Published* (suele tardar
menos de un minuto, es puro estático).

Si por algún motivo no arranca solo, hay un botón **Trigger deploy → Deploy site**
en esa misma pestaña.

---

## 4. Verificación final

1. Abrí `europa-2026-br0.netlify.app` (forzá recarga sin caché: Ctrl+Shift+R
   o Cmd+Shift+R, porque `index.html` a veces queda cacheado un rato)
2. Confirmá que el D28 ahora sea "Praga → Núremberg → Aurach" con fecha 17/10
3. Confirmá que el D33 sea el vuelo Berlín → Roma con fecha 22/10
4. Entrá a algún lugar que ya tenías tachado en Berlín (por ejemplo Reichstag)
   y confirmá que sigue marcado como visto — eso confirma que la migración SQL
   pegó bien

---

## Orden resumido

```
1. Supabase   → correr migracion_alemania.sql
2. GitHub     → push de data-viaje.js + app_core.js + migracion_alemania.sql
3. Netlify    → se despliega solo
4. Navegador  → recarga forzada y listo
```

**Por qué este orden y no otro:** el SQL primero porque no depende del código
nuevo — reasigna datos que ya están en la base, sin importar qué versión del
frontend esté corriendo. Si lo hicieras al revés (código primero), por unos
segundos la app mostraría el itinerario nuevo con las notas todavía ancladas
a los números de día viejos, y verías temporalmente cosas donde no van. No es
grave, pero no hay motivo para pasar por ese estado intermedio.
