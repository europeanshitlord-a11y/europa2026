-- ═══════════════════════════════════════════════════════════════════════
--  MIGRACIÓN — reestructuración Alemania (Praga → Aurach → Berlín)
--  Correr UNA SOLA VEZ, después de subir el nuevo data-viaje.js
--  Reasigna notas y tachados a sus nuevos días para que no se pierdan.
--  Envuelto en transacción: si algo falla, no se aplica nada.
-- ═══════════════════════════════════════════════════════════════════════

begin;

-- ── 1) LUGARES: los ids son 'dia::nombre'. Se remapean por NOMBRE exacto,
--       así el reasignado es preciso y no depende del número de día.
--       Afecta: tachados (checks) y lugar_notas (comentarios por lugar).

update tachados    set id = '31::Bebelplatz (quema de libros 1933)' where id = '29::Bebelplatz (quema de libros 1933)';
update lugar_notas set id = '31::Bebelplatz (quema de libros 1933)' where id = '29::Bebelplatz (quema de libros 1933)';
update tachados    set id = '31::Brandenburger Tor (la postal)' where id = '29::Brandenburger Tor (la postal)';
update lugar_notas set id = '31::Brandenburger Tor (la postal)' where id = '29::Brandenburger Tor (la postal)';
update tachados    set id = '31::Gendarmenmarkt (la plaza más linda)' where id = '29::Gendarmenmarkt (la plaza más linda)';
update lugar_notas set id = '31::Gendarmenmarkt (la plaza más linda)' where id = '29::Gendarmenmarkt (la plaza más linda)';
update tachados    set id = '31::Memorial al Holocausto (museo subterráneo gratis)' where id = '29::Memorial al Holocausto (museo subterráneo gratis)';
update lugar_notas set id = '31::Memorial al Holocausto (museo subterráneo gratis)' where id = '29::Memorial al Holocausto (museo subterráneo gratis)';
update tachados    set id = '31::Reichstag cúpula (GRATIS, reservar online)' where id = '29::Reichstag cúpula (GRATIS, reservar online)';
update lugar_notas set id = '31::Reichstag cúpula (GRATIS, reservar online)' where id = '29::Reichstag cúpula (GRATIS, reservar online)';
update tachados    set id = '32::Checkpoint Charlie' where id = '29::Checkpoint Charlie';
update lugar_notas set id = '32::Checkpoint Charlie' where id = '29::Checkpoint Charlie';
update tachados    set id = '32::East Side Gallery (1.3km Muro pintado)' where id = '29::East Side Gallery (1.3km Muro pintado)';
update lugar_notas set id = '32::East Side Gallery (1.3km Muro pintado)' where id = '29::East Side Gallery (1.3km Muro pintado)';
update tachados    set id = '32::Hackescher Markt + Hackesche Höfe' where id = '29::Hackescher Markt + Hackesche Höfe';
update lugar_notas set id = '32::Hackescher Markt + Hackesche Höfe' where id = '29::Hackescher Markt + Hackesche Höfe';
update tachados    set id = '33::Berlín - Tempelhof (ex aeropuerto, parque)' where id = '30::Berlín - Tempelhof (ex aeropuerto, parque)';
update lugar_notas set id = '33::Berlín - Tempelhof (ex aeropuerto, parque)' where id = '30::Berlín - Tempelhof (ex aeropuerto, parque)';
update tachados    set id = '33::Kreuzberg - Markthalle Neun (street food jueves)' where id = '30::Kreuzberg - Markthalle Neun (street food jueves)';
update lugar_notas set id = '33::Kreuzberg - Markthalle Neun (street food jueves)' where id = '30::Kreuzberg - Markthalle Neun (street food jueves)';
update tachados    set id = '33::Kreuzberg - Oranienplatz (corazón multicultural)' where id = '30::Kreuzberg - Oranienplatz (corazón multicultural)';
update lugar_notas set id = '33::Kreuzberg - Oranienplatz (corazón multicultural)' where id = '30::Kreuzberg - Oranienplatz (corazón multicultural)';
update tachados    set id = '33::Tiergarten + Siegessäule' where id = '32::Tiergarten + Siegessäule';
update lugar_notas set id = '33::Tiergarten + Siegessäule' where id = '32::Tiergarten + Siegessäule';
update tachados    set id = '28::Aurach (con los tíos)' where id = '33::Aurach (con los tíos)';
update lugar_notas set id = '28::Aurach (con los tíos)' where id = '33::Aurach (con los tíos)';
update tachados    set id = '29::Rothenburg - Marktplatz + Rathaus' where id = '34::Rothenburg - Marktplatz + Rathaus';
update lugar_notas set id = '29::Rothenburg - Marktplatz + Rathaus' where id = '34::Rothenburg - Marktplatz + Rathaus';
update tachados    set id = '29::Rothenburg - Murallas caminables completas' where id = '34::Rothenburg - Murallas caminables completas';
update lugar_notas set id = '29::Rothenburg - Murallas caminables completas' where id = '34::Rothenburg - Murallas caminables completas';
update tachados    set id = '29::Rothenburg - Plönlein (la esquina más fotografiada)' where id = '34::Rothenburg - Plönlein (la esquina más fotografiada)';
update lugar_notas set id = '29::Rothenburg - Plönlein (la esquina más fotografiada)' where id = '34::Rothenburg - Plönlein (la esquina más fotografiada)';
update tachados    set id = '30::Núremberg - Bratwursthäusle (salchichas originales)' where id = '34::Núremberg - Bratwursthäusle (salchichas originales)';
update lugar_notas set id = '30::Núremberg - Bratwursthäusle (salchichas originales)' where id = '34::Núremberg - Bratwursthäusle (salchichas originales)';
update tachados    set id = '30::Núremberg - Hauptmarkt + Schöner Brunnen' where id = '34::Núremberg - Hauptmarkt + Schöner Brunnen';
update lugar_notas set id = '30::Núremberg - Hauptmarkt + Schöner Brunnen' where id = '34::Núremberg - Hauptmarkt + Schöner Brunnen';
update tachados    set id = '30::Núremberg - Kaiserburg (Castillo Imperial)' where id = '34::Núremberg - Kaiserburg (Castillo Imperial)';
update lugar_notas set id = '30::Núremberg - Kaiserburg (Castillo Imperial)' where id = '34::Núremberg - Kaiserburg (Castillo Imperial)';

-- ── 2) NOTAS POR DÍA: se mueven al día que conserva el mismo contenido.
--       Se usa un offset temporal (+1000) para evitar choques de primary key.
--       Mapa:  D29→D31 (Berlín histórico) · D30→D33 (barrios)
--              D33→D28 (llegada Aurach)   · D34→D29 (Rothenburg)
--              D36→D34 (vuelo de vuelta)  · D32 queda igual

-- notas
update notas set dia = 1029 where dia = 29;
update notas set dia = 1030 where dia = 30;
update notas set dia = 1033 where dia = 33;
update notas set dia = 1034 where dia = 34;
update notas set dia = 1036 where dia = 36;
update notas set dia = 31 where dia = 1029;
update notas set dia = 33 where dia = 1030;
update notas set dia = 28 where dia = 1033;
update notas set dia = 29 where dia = 1034;
update notas set dia = 34 where dia = 1036;

-- lugares_orden
update lugares_orden set dia = 1029 where dia = 29;
update lugares_orden set dia = 1030 where dia = 30;
update lugares_orden set dia = 1033 where dia = 33;
update lugares_orden set dia = 1034 where dia = 34;
update lugares_orden set dia = 1036 where dia = 36;
update lugares_orden set dia = 31 where dia = 1029;
update lugares_orden set dia = 33 where dia = 1030;
update lugares_orden set dia = 28 where dia = 1033;
update lugares_orden set dia = 29 where dia = 1034;
update lugares_orden set dia = 34 where dia = 1036;

-- fechas_custom
update fechas_custom set id = 1029 where id = 29;
update fechas_custom set id = 1030 where id = 30;
update fechas_custom set id = 1033 where id = 33;
update fechas_custom set id = 1034 where id = 34;
update fechas_custom set id = 1036 where id = 36;
update fechas_custom set id = 31 where id = 1029;
update fechas_custom set id = 33 where id = 1030;
update fechas_custom set id = 28 where id = 1033;
update fechas_custom set id = 29 where id = 1034;
update fechas_custom set id = 34 where id = 1036;

-- lugares_custom y gastos: columna 'dia' normal, sin primary key en juego
update lugares_custom set dia = 1029 where dia = 29;
update lugares_custom set dia = 1030 where dia = 30;
update lugares_custom set dia = 1033 where dia = 33;
update lugares_custom set dia = 1034 where dia = 34;
update lugares_custom set dia = 1036 where dia = 36;
update lugares_custom set dia = 31 where dia = 1029;
update lugares_custom set dia = 33 where dia = 1030;
update lugares_custom set dia = 28 where dia = 1033;
update lugares_custom set dia = 29 where dia = 1034;
update lugares_custom set dia = 34 where dia = 1036;

update gastos set dia = 1029 where dia = 29;
update gastos set dia = 1030 where dia = 30;
update gastos set dia = 1033 where dia = 33;
update gastos set dia = 1034 where dia = 34;
update gastos set dia = 1036 where dia = 36;
update gastos set dia = 31 where dia = 1029;
update gastos set dia = 33 where dia = 1030;
update gastos set dia = 28 where dia = 1033;
update gastos set dia = 29 where dia = 1034;
update gastos set dia = 34 where dia = 1036;

-- ── 3) DÍAS QUE YA NO EXISTEN (D31 Potsdam, D35 Núremberg→Roma,
--       y el viejo D28 'llegada Berlín'). Sus notas quedarían huérfanas.
--       Están COMENTADAS a propósito: revisá si tenías algo escrito antes
--       de borrarlas. Descomentá solo si querés limpiarlas.

-- delete from notas where dia in (31, 35);
-- delete from tachados    where id like '31::%' or id like '35::%';
-- delete from lugar_notas where id like '31::%' or id like '35::%';

commit;

-- ── VERIFICACIÓN (correr después del commit) ──
-- select dia, left(nota, 40) from notas order by dia;
-- select id from tachados order by id;
