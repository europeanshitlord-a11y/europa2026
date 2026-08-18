window.VIAJE = {
  dias: [
    // ITALIA IDA (22-24/09)
    { dia: 1, fecha: "22/09", diaSemana: "Mar", pais: "Argentina → Italia", ciudad: "Vuelo BUE → Roma", emoji: "✈️",
      plan: "AEP 11:45 → GRU 14:25. Escala 3h30 en São Paulo. GRU 17:55 → Roma FCO 10:10 (+1). Total 17h25.",
      transportes: [
        {tipo:"vuelo", desc:"LA8193 · AEP → GRU", info:"22/09 11:45 → 14:25 · 2h40 · A320"},
        {tipo:"escala", desc:"Escala en São Paulo (GRU)", info:"3h30 · cambio de avión"},
        {tipo:"vuelo", desc:"LA8120 · GRU → FCO", info:"22/09 17:55 → 23/09 10:10 · 11h15 · B773"}
      ],
      lugares: []},

    { dia: 2, fecha: "23/09", diaSemana: "Mié", pais: "Italia", ciudad: "Fiumicino", emoji: "🇮🇹",
      plan: "Llegada FCO 10:10. Hotel. Almuerzo canal. Borgo Valadier. Atardecer Faro Isola Sacra.",
      transportes: [{tipo:"taxi", desc:"FCO → Hotel Fiumicino", info:"5 min"}],
      lugares: [
        { nombre: "Borgo Valadier (Via Torre Clementina)", tipo: "monumento", coords: "41.7706,12.2351" },
        { nombre: "Iglesia Santa Maria Porto della Salute", tipo: "iglesia", coords: "41.7711,12.2358" },
        { nombre: "Torre Alessandrina", tipo: "monumento", coords: "41.7700,12.2342" },
        { nombre: "Locomotora 1880 (infopoint)", tipo: "monumento", coords: "41.7708,12.2362" },
        { nombre: "Fontana delle Cinque Lune", tipo: "monumento", coords: "41.7707,12.2353" },
        { nombre: "Faro Viejo Isola Sacra (atardecer)", tipo: "mirador", coords: "41.7531,12.2272" },
        { nombre: "Bastianelli al Molo (canal, mariscos)", tipo: "bar", coords: "41.7714,12.2347" },
      ]},

    { dia: 3, fecha: "24/09", diaSemana: "Jue", pais: "Italia → Croacia", ciudad: "Roma + vuelo a Dubrovnik", emoji: "🇮🇹✈️",
      plan: "OPCIÓN 2: Leonardo Express FCO→Termini 7:45am. Roma a pie 8:30-16:15. Vuelo FCO→DBV 20:50.",
      transportes: [
        {tipo:"tren", desc:"Leonardo Express FCO ↔ Termini", info:"32 min · 14€ · cada 15min"},
        {tipo:"vuelo", desc:"FCO → DBV", info:"24/09 20:50 · ~2hs · Ryanair/ITA 50-90€"}
      ],
      lugares: [
        { nombre: "Santa Maria Maggiore (mosaicos s.V)", tipo: "iglesia", coords: "41.8975,12.4983" },
        { nombre: "Panteón (óculo al cielo, gratis)", tipo: "monumento", coords: "41.8986,12.4769", booking: "https://www.coopculture.it/it/pantheon.cfm" },
        { nombre: "Largo di Torre Argentina (donde mataron a César)", tipo: "ruinas", coords: "41.8957,12.4764" },
        { nombre: "Piazza Navona (3 fuentes Bernini)", tipo: "plaza", coords: "41.8992,12.4731" },
        { nombre: "Campo de' Fiori (Giordano Bruno)", tipo: "plaza", coords: "41.8956,12.4725" },
        { nombre: "Fontana di Trevi", tipo: "monumento", coords: "41.9009,12.4833" },
        { nombre: "Escalinata de España", tipo: "monumento", coords: "41.9058,12.4828" },
        { nombre: "San Pietro in Vincoli (Moisés de Miguel Ángel)", tipo: "iglesia", coords: "41.8939,12.4934" },
        { nombre: "Foro Romano (por fuera)", tipo: "ruinas", coords: "41.8925,12.4853", booking: "https://www.coopculture.it/it/colosseo.cfm" },
        { nombre: "Coliseo + Arco de Constantino (por fuera)", tipo: "monumento", coords: "41.8902,12.4922", booking: "https://www.coopculture.it/it/colosseo.cfm" },
      ]},

    // CROACIA (24/09 noche - 01/10)
    { dia: 4, fecha: "24/09", diaSemana: "Jue", pais: "Croacia", ciudad: "Llegada Dubrovnik (noche)", emoji: "🇭🇷",
      plan: "Llegada DBV ~23hs. Hotel. Dormir.",
      transportes: [{tipo:"taxi", desc:"DBV → Hotel", info:"~25 min · ~30€"}],
      lugares: []},

    { dia: 5, fecha: "25/09", diaSemana: "Vie", pais: "Croacia", ciudad: "Dubrovnik", emoji: "🇭🇷",
      plan: "Murallas + casco histórico (Stradun). Café Buža al atardecer. Cruceros llegan 10-15hs (evitar).",
      transportes: [],
      lugares: [
        { nombre: "Murallas de Dubrovnik (2km, 35€)", tipo: "monumento", coords: "42.6414,18.1097", booking: "https://www.dubrovnik-explore.com/citywalls/" },
        { nombre: "Stradun / Placa (calle de mármol)", tipo: "calle", coords: "42.6411,18.1100" },
        { nombre: "Puerta de Pile + Fuente de Onofrio", tipo: "monumento", coords: "42.6411,18.1075" },
        { nombre: "Plaza Luža (Torre Reloj + Columna Orlando + Sponza)", tipo: "plaza", coords: "42.6414,18.1117" },
        { nombre: "Plaza Gundulićeva (mercadito)", tipo: "mercado", coords: "42.6408,18.1111" },
        { nombre: "Catedral de la Asunción", tipo: "iglesia", coords: "42.6406,18.1108" },
        { nombre: "Iglesia de San Blas", tipo: "iglesia", coords: "42.6411,18.1114" },
        { nombre: "Monasterio Franciscano (farmacia 1317)", tipo: "monumento", coords: "42.6414,18.1083" },
        { nombre: "Monasterio Dominicano", tipo: "monumento", coords: "42.6418,18.1115" },
        { nombre: "Palacio del Rector", tipo: "museo", coords: "42.6406,18.1119" },
        { nombre: "Café Buža (bar en agujero de muralla)", tipo: "bar", coords: "42.6394,18.1106" },
      ]},

    { dia: 6, fecha: "26/09", diaSemana: "Sáb", pais: "Croacia", ciudad: "Dubrovnik", emoji: "🇭🇷",
      plan: "Mt. Srđ + Lokrum + Lovrijenac. Playita.",
      transportes: [],
      lugares: [
        { nombre: "Teleférico Mt. Srđ (27€, vista a 412m)", tipo: "mirador", coords: "42.6414,18.1131", booking: "https://www.dubrovnik-cable-car.com/en" },
        { nombre: "Isla Lokrum (ferry 15min, monasterio, Mar Muerto)", tipo: "naturaleza", coords: "42.6275,18.1192", booking: "https://lokrum.hr/tickets/" },
        { nombre: "Fortaleza Lovrijenac (Gibraltar de Dubrovnik)", tipo: "monumento", coords: "42.6406,18.1064" },
        { nombre: "Banje Beach (playita cerca del casco)", tipo: "naturaleza", coords: "42.6437,18.1150" },
      ]},

    { dia: 7, fecha: "27/09", diaSemana: "Dom", pais: "Croacia", ciudad: "Dubrovnik → Split", emoji: "🇭🇷",
      plan: "Bus DBV→Split 4-5hs (Arriba/FlixBus, ~25€). Llegada Split. Riva al atardecer.",
      transportes: [{tipo:"bus", desc:"Dubrovnik → Split", info:"4-5hs · ~25€ · Arriba/FlixBus"}],
      lugares: [
        { nombre: "Riva (paseo costanero, palmeras)", tipo: "plaza", coords: "43.5072,16.4400" },
      ]},

    { dia: 8, fecha: "28/09", diaSemana: "Lun", pais: "Croacia", ciudad: "Hvar + Pakleni (day trip)", emoji: "🇭🇷",
      plan: "Ferry Split→Hvar (Krilo/TP Line 1hs ~15€ rápido, o Jadrolinija 2hs 7€). Casco + Španjola + Pakleni en taxi boat.",
      transportes: [
        {tipo:"ferry", desc:"Split → Hvar", info:"Krilo/TP Line 1hs ~15€ · Jadrolinija 2hs 7€"},
        {tipo:"barco", desc:"Hvar → Pakleni (taxi boat)", info:"5 min · 5€"}
      ],
      lugares: [
        { nombre: "Plaza San Esteban (Trg Sv. Stjepana, más grande Dalmacia)", tipo: "plaza", coords: "43.1717,16.4392" },
        { nombre: "Catedral de San Esteban (subir campanario)", tipo: "iglesia", coords: "43.1719,16.4406" },
        { nombre: "Fortaleza Španjola (25min subida, vista Pakleni)", tipo: "monumento", coords: "43.1736,16.4400" },
        { nombre: "Arsenal + Teatro Municipal (1612, primer teatro Balcanes)", tipo: "museo", coords: "43.1714,16.4392" },
        { nombre: "Loggia veneciana", tipo: "monumento", coords: "43.1717,16.4395" },
        { nombre: "Pakleni - Palmižana (la más visitada)", tipo: "naturaleza", coords: "43.1633,16.4019" },
        { nombre: "Pakleni - Stipanska (cala tranquila)", tipo: "naturaleza", coords: "43.1614,16.4172" },
        { nombre: "Pakleni - Vlaka (la más solitaria)", tipo: "naturaleza", coords: "43.1572,16.3919" },
        { nombre: "Pakleni - Zdrilca (paso entre islas)", tipo: "naturaleza", coords: "43.1620,16.4100" },
        { nombre: "Hula Hula Beach Bar (sunset)", tipo: "bar", coords: "43.1700,16.4350" },
      ]},

    { dia: 9, fecha: "29/09", diaSemana: "Mar", pais: "Croacia", ciudad: "Split", emoji: "🇭🇷",
      plan: "Palacio Diocleciano profundo + Monte Marjan + Sustipan al atardecer. Si sobra tiempo: bus a Trogir o Primošten (40min-1h).",
      transportes: [],
      lugares: [
        { nombre: "Palacio Diocleciano - Peristilio (esfinge egipcia 3500 años)", tipo: "monumento", coords: "43.5081,16.4403" },
        { nombre: "Catedral de San Domnio + campanario (5€)", tipo: "iglesia", coords: "43.5083,16.4404" },
        { nombre: "Sótanos del Palacio (subterráneos s.IV, 7€)", tipo: "ruinas", coords: "43.5078,16.4400" },
        { nombre: "Vestíbulo (domo abierto, klapa a capella)", tipo: "monumento", coords: "43.5079,16.4403" },
        { nombre: "Templo de Júpiter (baptisterio)", tipo: "monumento", coords: "43.5085,16.4400" },
        { nombre: "Puerta Áurea + estatua Grgur Ninski (frotar el dedo)", tipo: "monumento", coords: "43.5092,16.4400" },
        { nombre: "Narodni trg / Pjaca (plaza medieval)", tipo: "plaza", coords: "43.5083,16.4392" },
        { nombre: "Voćni trg (plaza de la Fruta)", tipo: "plaza", coords: "43.5075,16.4389" },
        { nombre: "Trg Republike (Prokurative)", tipo: "plaza", coords: "43.5075,16.4378" },
        { nombre: "Pazar (mercado de mañana)", tipo: "mercado", coords: "43.5082,16.4414" },
        { nombre: "Peškarija (mercado de pescado)", tipo: "mercado", coords: "43.5083,16.4378" },
        { nombre: "Monte Marjan (mirador Vidilica, 20min a pie)", tipo: "mirador", coords: "43.5081,16.4267" },
        { nombre: "Sustipan Park (mejor atardecer de Split)", tipo: "mirador", coords: "43.5042,16.4297" },
        { nombre: "Academia Ghetto Club (jardín secreto en palacio)", tipo: "bar", coords: "43.5086,16.4400" },
        { nombre: "Bokeria (wine bar piedra s.IV)", tipo: "bar", coords: "43.5083,16.4400" },
        { nombre: "Zbirac (bar en Marjan, terraza)", tipo: "bar", coords: "43.5089,16.4267" },
        { nombre: "Trogir - Catedral San Lorenzo + Portal de Radovan (opcional, si sobra tiempo)", tipo: "iglesia", coords: "43.5172,16.2517" },
        { nombre: "Trogir - Fortaleza Kamerlengo (opcional)", tipo: "monumento", coords: "43.5167,16.2497" },
        { nombre: "Primošten - casco en península (opcional)", tipo: "plaza", coords: "43.5856,15.9264" },
      ]},

    { dia: 10, fecha: "30/09", diaSemana: "Mié", pais: "Croacia → Eslovenia", ciudad: "Plitvice → Ljubljana", emoji: "🇭🇷🇸🇮",
      plan: "Salida 7am de Split. Plitvice 11-12hs. 4-5hs parque. Bus a Ljubljana 3:30hs ~35€.",
      transportes: [
        {tipo:"bus", desc:"Split → Plitvice", info:"4-5hs · temprano · ~35€"},
        {tipo:"bus", desc:"Plitvice → Ljubljana", info:"3:30hs · 35€"}
      ],
      lugares: [
        { nombre: "Plitvice Ulaz 1 (Veliki Slap 78m, la más alta Croacia)", tipo: "naturaleza", coords: "44.9011,15.6203", booking: "https://np-plitvicka-jezera.hr/en/visiting/prices-and-working-hours/" },
        { nombre: "Lago Kozjak (barquito eléctrico gratuito)", tipo: "naturaleza", coords: "44.8847,15.6014" },
      ]},

    // ESLOVENIA (01/10 - 04/10),

    { dia: 11, fecha: "01/10", diaSemana: "Jue", pais: "Eslovenia", ciudad: "Ljubljana ciudad", emoji: "🇸🇮",
      plan: "Día 1 ciudad: castillo + puentes + mercado + Metelkova de noche.",
      transportes: [],
      lugares: [
        { nombre: "Castillo de Ljubljana (funicular, Torre del Vigía 360°)", tipo: "monumento", coords: "46.0489,14.5085" },
        { nombre: "Triple Puente / Tromostovje (Plečnik)", tipo: "monumento", coords: "46.0514,14.5061" },
        { nombre: "Puente del Dragón (Zmajski most, art nouveau)", tipo: "monumento", coords: "46.0525,14.5092" },
        { nombre: "Plaza Prešeren (corazón ciudad, Iglesia franciscana rosa)", tipo: "plaza", coords: "46.0517,14.5061" },
        { nombre: "Mercado Central de Plečnik (columnata)", tipo: "mercado", coords: "46.0517,14.5078" },
        { nombre: "Catedral de San Nicolás (puertas de bronce)", tipo: "iglesia", coords: "46.0517,14.5072" },
        { nombre: "Mestni trg (Plaza Ayuntamiento + Fuente Tres Ríos Robba)", tipo: "plaza", coords: "46.0508,14.5072" },
        { nombre: "Kongresni trg", tipo: "plaza", coords: "46.0511,14.5044" },
        { nombre: "Casa de Plečnik en Trnovo (museo, 6€)", tipo: "museo", coords: "46.0411,14.4986" },
        { nombre: "Tivoli Park (paseo Jakopič)", tipo: "naturaleza", coords: "46.0531,14.4956" },
        { nombre: "Metelkova (ex cuartel yugoslavo, arte alternativo)", tipo: "barrio", coords: "46.0586,14.5128" },
        { nombre: "Nebotičnik (bar terraza rascacielos años 30)", tipo: "bar", coords: "46.0508,14.5044" },
        { nombre: "Daktari (bar bohemio)", tipo: "bar", coords: "46.0497,14.5094" },
        { nombre: "Cajzlna (Metelkova)", tipo: "bar", coords: "46.0586,14.5128" },
        { nombre: "Slovenska hiša (productos locales)", tipo: "bar", coords: "46.0508,14.5067" },
      ]},

    { dia: 12, fecha: "02/10", diaSemana: "Vie", pais: "Eslovenia", ciudad: "Bled (day trip)", emoji: "🇸🇮",
      plan: "Tren/bus 1hs. Lago + Mala Osojnica + isla en bote + Vintgar Gorge.",
      transportes: [{tipo:"tren", desc:"Ljubljana → Bled", info:"1hs · ~7€"}],
      lugares: [
        { nombre: "Lago de Bled (ir 7-8am sin gente)", tipo: "naturaleza", coords: "46.3625,14.1108" },
        { nombre: "Isla con Iglesia Asunción (bote pletna 18€)", tipo: "monumento", coords: "46.3625,14.0922", booking: "https://www.bled.si/en/what-to-see/natural-sights/lake-bled/blejski-otok/" },
        { nombre: "Castillo de Bled (acantilado, vista Alpes Julianos)", tipo: "monumento", coords: "46.3692,14.1003", booking: "https://www.blejski-grad.si/en/" },
        { nombre: "Mala Osojnica (LA postal, 30min caminata)", tipo: "mirador", coords: "46.3667,14.0850" },
        { nombre: "Vintgar Gorge (pasarela sobre el río, 8€)", tipo: "naturaleza", coords: "46.3936,14.0933", booking: "https://vintgar.si/en/tickets/" },
        { nombre: "Gostilna pri Planincu (kremšnita)", tipo: "bar", coords: "46.3678,14.1097" },
      ]},

    { dia: 13, fecha: "03/10", diaSemana: "Sáb", pais: "Eslovenia", ciudad: "Cuevas Škocjan + relax", emoji: "🇸🇮",
      plan: "Bus Ljubljana→Divača 1hs15 + taxi 5km. Tour 24€. Llevá abrigo (12°C).",
      transportes: [{tipo:"bus", desc:"Ljubljana → Divača", info:"1hs15 + taxi 5km"}],
      lugares: [
        { nombre: "Cuevas Škocjan (cañón subterráneo + puente colgante 45m)", tipo: "naturaleza", coords: "45.6644,13.9897", booking: "https://www.park-skocjanske-jame.si/en/visitor-info/entry-and-tickets" },
      ]},

    // AUSTRIA (04/10 - 13/10),

    { dia: 14, fecha: "04/10", diaSemana: "Dom", pais: "Eslovenia → Austria", ciudad: "Llegada Salzburgo", emoji: "🇦🇹",
      plan: "Tren Ljubljana→Salzburgo 4-5hs ~30€. Tarde Getreidegasse + cena.",
      transportes: [{tipo:"tren", desc:"Ljubljana → Salzburgo", info:"4-5hs · ~30€ · ÖBB"}],
      lugares: [
        { nombre: "Getreidegasse 9 (casa natal Mozart)", tipo: "museo", coords: "47.8003,13.0431" },
        { nombre: "Residenzplatz + Glockenspiel", tipo: "plaza", coords: "47.7986,13.0461" },
      ]},

    { dia: 15, fecha: "05/10", diaSemana: "Lun", pais: "Austria", ciudad: "Königssee + Salzburgo ciudad + Hellbrunn", emoji: "🇦🇹",
      plan: "Día completo con auto. 7:00 salida → Königssee + St. Bartholomä (barco 2hs) → 11:00 vuelta → Festung + Mirabell + Catedral + Domplatz + Kapitelplatz + Mönchsberg + Stiftskirche → 16:00 Hellbrunn (Wasserspiele, en auto) → cierre en Augustiner o Tomaselli.",
      transportes: [{tipo:"auto", desc:"Salzburgo ⇄ Königssee / Hellbrunn", info:"día completo en auto"}],
      lugares: [
        { nombre: "Königssee (lago glaciar, paredes 2000m)", tipo: "naturaleza", coords: "47.5872,12.9892", booking: "https://www.seenschifffahrt.de/en/koenigssee/timetable-prices/" },
        { nombre: "St. Bartholomä (capilla roja en isla)", tipo: "iglesia", coords: "47.5547,12.9778" },
        { nombre: "Festung Hohensalzburg (funicular)", tipo: "monumento", coords: "47.7950,13.0478", booking: "https://www.salzburg-burgen.at/en/hohensalzburg/" },
        { nombre: "Mirabellgarten (escaleras Do-Re-Mi)", tipo: "jardín", coords: "47.8042,13.0411" },
        { nombre: "Catedral de Salzburgo Dom (bautismo Mozart)", tipo: "iglesia", coords: "47.7975,13.0467" },
        { nombre: "Domplatz", tipo: "plaza", coords: "47.7975,13.0467" },
        { nombre: "Kapitelplatz (bola dorada Sphaera)", tipo: "plaza", coords: "47.7972,13.0469" },
        { nombre: "Mönchsberg (mirador gratis a pie)", tipo: "mirador", coords: "47.7975,13.0419" },
        { nombre: "Stiftskirche St. Peter + catacumbas", tipo: "iglesia", coords: "47.7967,13.0456" },
        { nombre: "Hellbrunn Palace + Wasserspiele (fuentes-trampa, 13€)", tipo: "jardín", coords: "47.7625,13.0606", booking: "https://www.hellbrunn.at/en/tickets/" },
        { nombre: "Augustiner Bräustübl (cervecería monasterio 1621)", tipo: "bar", coords: "47.8031,13.0306" },
        { nombre: "Café Tomaselli (desde 1700)", tipo: "bar", coords: "47.7989,13.0461" },
      ]},

    { dia: 16, fecha: "06/10", diaSemana: "Mar", pais: "Austria", ciudad: "Día picante: St. Wolfgang + Hallstatt + Grossglockner + Zell am See", emoji: "🇦🇹",
      plan: "6:30 salida con auto. St. Wolfgang (Schafbergbahn) → Hallstatt → Grossglockner (peaje 38€) → Zell am See → vuelta 17:15.",
      transportes: [{tipo:"auto", desc:"Ruta circular alpina", info:"~10hs día completo · peaje Grossglockner 38€"}],
      lugares: [
        { nombre: "St. Wolfgang - Schafbergbahn (tren cremallera vapor 1783m)", tipo: "naturaleza", coords: "47.7383,13.4458", booking: "https://www.schafbergbahn.at/en/" },
        { nombre: "St. Wolfgang - Iglesia (altar Pacher 1481)", tipo: "iglesia", coords: "47.7378,13.4461" },
        { nombre: "St. Wolfgang - Puerto lacustre", tipo: "naturaleza", coords: "47.7380,13.4470" },
        { nombre: "Hallstatt - Skywalk Welterbeblick (la postal)", tipo: "mirador", coords: "47.5611,13.6489" },
        { nombre: "Hallstatt - Marktplatz (foto más reproducida Austria)", tipo: "plaza", coords: "47.5614,13.6464" },
        { nombre: "Hallstatt - Beinhaus (cráneos pintados)", tipo: "monumento", coords: "47.5631,13.6469" },
        { nombre: "Grossglockner - Fuscher Törl (2428m)", tipo: "mirador", coords: "47.1233,12.8347", booking: "https://www.grossglockner.at/en/toll-and-prices" },
        { nombre: "Grossglockner - Kaiser-Franz-Josefs-Höhe (glaciar Pasterze)", tipo: "naturaleza", coords: "47.0744,12.7594", booking: "https://www.grossglockner.at/en/toll-and-prices" },
        { nombre: "Zell am See - Promenade lacustre", tipo: "naturaleza", coords: "47.3236,12.7956" },
        { nombre: "Zell am See - Vogelturm (torre medieval s.XIII)", tipo: "monumento", coords: "47.3239,12.7956" },
      ]},

    { dia: 17, fecha: "07/10", diaSemana: "Mié", pais: "Austria", ciudad: "Excursión a Innsbruck (ida y vuelta)", emoji: "🇦🇹",
      plan: "Day trip en tren. 7:00 Salzburgo→Innsbruck (2hs ~25€) → casco histórico a pie + Nordkette → ~19:00 vuelta Innsbruck→Salzburgo. Se duerme otra vez en Salzburgo (no se mueve el equipaje).",
      transportes: [{tipo:"tren", desc:"Salzburgo → Innsbruck → Salzburgo", info:"2hs c/tramo · ~50€ ida y vuelta · ÖBB"}],
      lugares: [
        { nombre: "Goldenes Dachl (2657 tejas doradas cobre)", tipo: "monumento", coords: "47.2683,11.3933" },
        { nombre: "María-Theresien-Strasse (calle barroca con Alpes)", tipo: "calle", coords: "47.2647,11.3936" },
        { nombre: "Hofkirche (28 estatuas bronce + tumba Maximiliano I)", tipo: "iglesia", coords: "47.2683,11.3953" },
        { nombre: "Stadtturm (torre medieval, subir)", tipo: "monumento", coords: "47.2681,11.3933" },
        { nombre: "Nordkette (teleférico Zaha Hadid, 2300m, 44€)", tipo: "naturaleza", coords: "47.3097,11.3781", booking: "https://www.nordkette.com/en/nordkette-tickets.html" },
        { nombre: "Stiftskeller (bar local)", tipo: "bar", coords: "47.2681,11.3944" },
        { nombre: "Café Munding (desde 1803)", tipo: "bar", coords: "47.2683,11.3947" },
      ]},

    { dia: 18, fecha: "08/10", diaSemana: "Jue", pais: "Austria", ciudad: "Salzburgo → Viena", emoji: "🇦🇹",
      plan: "Salida por la mañana. Tren Salzburgo→Viena 2h30 ~40€ (ÖBB Railjet, reservar anticipado). Check-in en Viena + tarde libre para primer contacto con la ciudad.",
      transportes: [{tipo:"tren", desc:"Salzburgo → Viena", info:"2h30 · ~40€ · ÖBB Railjet"}],
      lugares: []},

    { dia: 19, fecha: "09/10", diaSemana: "Vie", pais: "Austria", ciudad: "Día libre en Viena / Budapest", emoji: "🇦🇹",
      plan: "Día flexible y movible: recorrer Viena a gusto, descansar del ritmo, o usarlo como colchón para lugares pendientes. También sirve como día extra si se decide reforzar el day trip a Budapest. Reubicable si más adelante cambia el orden del viaje.",
      transportes: [],
      lugares: []},

    { dia: 20, fecha: "10/10", diaSemana: "Sáb", pais: "Austria", ciudad: "Viena - Día 1 centro histórico", emoji: "🇦🇹",
      plan: "Stephansdom + Hofburg + Graben + Ópera + Karlskirche + Naschmarkt.",
      transportes: [],
      lugares: [
        { nombre: "Stephansdom / Catedral San Esteban (subir torre sur)", tipo: "iglesia", coords: "48.2086,16.3725" },
        { nombre: "Graben + Pestsäule (columna de la peste)", tipo: "calle", coords: "48.2089,16.3697" },
        { nombre: "Hofburg / Palacio Imperial (Sisi + Tesoro)", tipo: "museo", coords: "48.2078,16.3656", booking: "https://www.hofburg-wien.at/en/" },
        { nombre: "Heldenplatz (Anschluss 1938)", tipo: "plaza", coords: "48.2069,16.3636" },
        { nombre: "Volksgarten + Templo de Teseo", tipo: "jardín", coords: "48.2081,16.3583" },
        { nombre: "Staatsoper / Ópera Estatal", tipo: "monumento", coords: "48.2025,16.3692", booking: "https://www.wiener-staatsoper.at/spielplan-tickets/" },
        { nombre: "Karlskirche (ascensor a frescos cúpula)", tipo: "iglesia", coords: "48.1981,16.3719" },
        { nombre: "Naschmarkt (sábados feria pulgas)", tipo: "mercado", coords: "48.1989,16.3636" },
        { nombre: "Café Central (Trotsky y Freud)", tipo: "bar", coords: "48.2103,16.3658" },
        { nombre: "Loos American Bar (interior 1908)", tipo: "bar", coords: "48.2089,16.3711" },
      ]},

    { dia: 21, fecha: "11/10", diaSemana: "Dom", pais: "Austria", ciudad: "Viena - Día 2 palacios", emoji: "🇦🇹",
      plan: "Schönbrunn + Belvedere + MQ + Hundertwasserhaus + Prater.",
      transportes: [],
      lugares: [
        { nombre: "Schönbrunn (jardines gratis + Gloriette)", tipo: "jardín", coords: "48.1856,16.3122", booking: "https://www.schoenbrunn.at/en/planning/tickets" },
        { nombre: "Belvedere (El Beso de Klimt, 17€)", tipo: "museo", coords: "48.1914,16.3811", booking: "https://www.belvedere.at/en/buy-tickets" },
        { nombre: "MuseumsQuartier MQ (cubos de colores)", tipo: "plaza", coords: "48.2031,16.3597" },
        { nombre: "Leopold Museum (Schiele + Klimt + Kokoschka)", tipo: "museo", coords: "48.2031,16.3592", booking: "https://www.leopoldmuseum.org/en/visit/prices" },
        { nombre: "Hundertwasserhaus (foto rápida)", tipo: "monumento", coords: "48.2078,16.3942" },
        { nombre: "Prater + Riesenrad (rueda 1897, El Tercer Hombre)", tipo: "monumento", coords: "48.2167,16.3958", booking: "https://www.wienerprater.at/en/giant-ferris-wheel/", booking: "https://www.wienerprater.at/en/giant-ferris-wheel/" },
        { nombre: "Café Hawelka (Buchteln después 22hs)", tipo: "bar", coords: "48.2086,16.3697" },
        { nombre: "Café Sperl (favorito Klimt y Schiele)", tipo: "bar", coords: "48.1994,16.3614" },
      ]},

    { dia: 22, fecha: "12/10", diaSemana: "Lun", pais: "Eslovaquia (day trip)", ciudad: "Bratislava", emoji: "🇸🇰",
      plan: "Tren Viena→Bratislava 1hs ~12€. Salir 8am, volver ~19hs.",
      transportes: [{tipo:"tren", desc:"Viena → Bratislava", info:"1hs · 10-15€ · varios por día"}],
      lugares: [
        { nombre: "Castillo de Bratislava (vista a Austria y Hungría)", tipo: "monumento", coords: "48.1422,17.1000", booking: "https://www.bratislava-hrad.sk/en/visit" },
        { nombre: "Catedral de San Martín (11 reyes coronados)", tipo: "iglesia", coords: "48.1428,17.1056" },
        { nombre: "Hlavné námestie (plaza + Fuente de Roldán)", tipo: "plaza", coords: "48.1444,17.1086" },
        { nombre: "Michalská brána (única puerta medieval, subir)", tipo: "monumento", coords: "48.1450,17.1075" },
        { nombre: "Čumil (voyeur saliendo de alcantarilla)", tipo: "monumento", coords: "48.1442,17.1092" },
        { nombre: "Most SNP (puente con disco volador, 7€)", tipo: "monumento", coords: "48.1383,17.1056", booking: "https://www.u-f-o.sk/en/" },
      ]},

    // CHEQUIA (13/10 - 16/10),

    { dia: 23, fecha: "13/10", diaSemana: "Mar", pais: "Hungría (day trip)", ciudad: "Budapest", emoji: "🇭🇺",
      plan: "Tren Viena→Budapest Railjet 2h20min, salida bien temprano. Recorrida a pie por Buda y Pest. Vuelta a dormir en Viena.",
      transportes: [
        {tipo:"tren", desc:"Viena → Budapest", info:"2h20min · Railjet/EuroCity · desde ~28-34€"},
        {tipo:"tren", desc:"Budapest → Viena", info:"2h20min · Railjet/EuroCity · vuelta a dormir en Viena"}
      ],
      lugares: [
        { nombre: "Budapest Keleti pályaudvar (estación de llegada)", tipo: "calle", coords: "47.5001,19.0827" },
        { nombre: "Hungarian Parliament Building (desde afuera, o tour interior)", tipo: "monumento", coords: "47.5070,19.0459" },
        { nombre: "Fisherman's Bastion / Halászbástya (mirador Danubio)", tipo: "mirador", coords: "47.5023,19.0347" },
        { nombre: "Buda Castle / Budavári Palota", tipo: "monumento", coords: "47.4965,19.0398" },
        { nombre: "Citadella (mirador Gellért Hill)", tipo: "mirador", coords: "47.4858,19.0355" },
        { nombre: "St. Stephen's Basilica / Szent István-bazilika", tipo: "iglesia", coords: "47.5008,19.0540" },
        { nombre: "Central Market Hall / Nagyvásárcsarnok", tipo: "mercado", coords: "47.4864,19.0577" },
      ]},

    { dia: 24, fecha: "13/10", diaSemana: "Mar", pais: "Austria → Chequia", ciudad: "Tren Viena → Praga (noche)", emoji: "🇨🇿",
      plan: "Tren Viena→Praga 4hs ~20€ (RegioJet). Llegada noche.",
      transportes: [{tipo:"tren", desc:"Viena → Praga", info:"4hs · 15-25€ · RegioJet"}],
      lugares: []},

    { dia: 25, fecha: "14/10", diaSemana: "Mié", pais: "Chequia", ciudad: "Praga - Casco viejo + Castillo", emoji: "🇨🇿",
      plan: "Mañana casco viejo. Tarde Castillo + Mala Strana. Noche Orloj.",
      transportes: [],
      lugares: [
        { nombre: "Orloj / Reloj Astronómico (1410)", tipo: "monumento", coords: "50.0871,14.4208" },
        { nombre: "Staroměstské náměstí / Plaza Ciudad Vieja", tipo: "plaza", coords: "50.0875,14.4211" },
        { nombre: "Týnský chrám / Iglesia de Týn", tipo: "iglesia", coords: "50.0878,14.4211" },
        { nombre: "Karlův most / Puente Carlos (al amanecer)", tipo: "monumento", coords: "50.0865,14.4116" },
        { nombre: "Prašná brána / Torre de la Pólvora", tipo: "monumento", coords: "50.0877,14.4280" },
        { nombre: "Obecní dům / Casa Municipal (art nouveau)", tipo: "monumento", coords: "50.0878,14.4275" },
        { nombre: "Pražský hrad / Castillo de Praga (el más grande del mundo)", tipo: "monumento", coords: "50.0900,14.4000", booking: "https://www.hrad.cz/en/visitor-information/tickets" },
        { nombre: "Katedrála sv. Víta / Catedral San Vito", tipo: "iglesia", coords: "50.0906,14.4003" },
        { nombre: "Zlatá ulička / Callejón Dorado (Kafka)", tipo: "monumento", coords: "50.0914,14.4042" },
        { nombre: "Hradčany + Malá Strana", tipo: "barrio", coords: "50.0890,14.4040" },
        { nombre: "Lennonova zeď / Muro de Lennon", tipo: "monumento", coords: "50.0851,14.4072" },
        { nombre: "Strahovský klášter (biblioteca barroca)", tipo: "museo", coords: "50.0868,14.3878", booking: "https://www.strahovskyklaster.cz/en/" },
      ]},

    { dia: 26, fecha: "15/10", diaSemana: "Jue", pais: "Chequia", ciudad: "Praga - Josefov + day trip Kutná Hora", emoji: "🇨🇿",
      plan: "Mañana Kutná Hora (tren 1hs ~5€). Tarde Josefov + Letná Park.",
      transportes: [{tipo:"tren", desc:"Praga → Kutná Hora", info:"1hs · ~5€"}],
      lugares: [
        { nombre: "Kostnice / Osario de Sedlec (40.000 huesos)", tipo: "monumento", coords: "49.9614,15.2850", booking: "https://www.kostnice.cz/en/" },
        { nombre: "Catedral Santa Bárbara (frescos mineros)", tipo: "iglesia", coords: "49.9478,15.2683", booking: "https://www.kathedrale-kutna-hora.de/en/" },
        { nombre: "Staronová synagoga (más antigua activa Europa, s.XIII)", tipo: "iglesia", coords: "50.0900,14.4181" },
        { nombre: "Starý židovský hřbitov (12.000 lápidas en 12 capas)", tipo: "monumento", coords: "50.0897,14.4175" },
        { nombre: "Pinkasova synagoga (80.000 nombres Holocausto)", tipo: "museo", coords: "50.0893,14.4172" },
        { nombre: "Letenské sady / Letná Park (mirador + cervecería)", tipo: "mirador", coords: "50.0978,14.4147" },
        { nombre: "Vyšehrad (tumbas Dvořák y Smetana)", tipo: "monumento", coords: "50.0646,14.4181" },
        { nombre: "U Zlatého Tygra (favorita Havel, Clinton estuvo)", tipo: "bar", coords: "50.0849,14.4158" },
        { nombre: "U Fleků (cervecería 1499)", tipo: "bar", coords: "50.0806,14.4189" },
        { nombre: "Grand Café Orient (único café cubista del mundo)", tipo: "bar", coords: "50.0874,14.4233" },
      ]},

    { dia: 27, fecha: "16/10", diaSemana: "Vie", pais: "Chequia", ciudad: "Č. Krumlov + Č. Budějovice + Hluboká", emoji: "🇨🇿",
      plan: "Salir 7am Praga. Č. Budějovice (2hs) → Hluboká (1hs) → Č. Krumlov (3hs). Vuelta a Praga a la noche.",
      transportes: [
        {tipo:"tren", desc:"Praga → Č. Budějovice", info:"2h30 · ~10€"},
        {tipo:"bus", desc:"Č. Budějovice → Hluboká", info:"10 min"},
        {tipo:"bus", desc:"→ Č. Krumlov", info:"30 min"},
        {tipo:"bus", desc:"Č. Krumlov → Praga (vuelta)", info:"3hs · ~10€ · RegioJet/Flixbus"}
      ],
      lugares: [
        { nombre: "Č. Budějovice - Náměstí Přemysla Otakara II (más grande Bohemia)", tipo: "plaza", coords: "48.9745,14.4747" },
        { nombre: "Č. Budějovice - Černá věž (torre medieval)", tipo: "monumento", coords: "48.9743,14.4742" },
        { nombre: "Č. Budějovice - Pivovar Budvar (cervecería original)", tipo: "museo", coords: "48.9847,14.4756" },
        { nombre: "Hluboká - Zámek (castillo blanco estilo Windsor)", tipo: "monumento", coords: "49.0519,14.4367" },
        { nombre: "Č. Krumlov - Zámek + Torre Pintada", tipo: "monumento", coords: "48.8128,14.3147" },
        { nombre: "Č. Krumlov - Plášťový most (puente cubierto)", tipo: "monumento", coords: "48.8122,14.3153" },
        { nombre: "Č. Krumlov - Casco UNESCO", tipo: "barrio", coords: "48.8108,14.3161" },
      ]},

    // ALEMANIA (17/10 - 22/10) — AURACH 17-19, BERLÍN 20-22

    { dia: 28, fecha: "17/10", diaSemana: "Sáb", pais: "Chequia → Alemania", ciudad: "Praga → Núremberg → Aurach", emoji: "🇨🇿🇩🇪",
      plan: "Mañana en Praga. Tren/bus a Núremberg. Los tíos buscan en auto → Aurach. Tarde tranqui con ellos.",
      transportes: [
        {tipo:"tren", desc:"Praga → Núremberg", info:"~4hs · ~40€ · verificar horario"},
        {tipo:"auto", desc:"Núremberg → Aurach (con tíos)", info:"~45 min"}
      ],
      lugares: [
        { nombre: "Aurach (con los tíos)", tipo: "barrio", coords: "49.2456,10.4006" },
      ]},

    { dia: 29, fecha: "18/10", diaSemana: "Dom", pais: "Alemania", ciudad: "Rothenburg + Dinkelsbühl (con tíos)", emoji: "🇩🇪",
      plan: "Excursión con los tíos por la Ruta Romántica: Rothenburg ob der Tauber a la mañana, Dinkelsbühl a la tarde.",
      transportes: [
        {tipo:"auto", desc:"Aurach → Rothenburg", info:"35km · ~45 min"},
        {tipo:"auto", desc:"Rothenburg → Dinkelsbühl", info:"45km · ~50 min"},
        {tipo:"auto", desc:"Dinkelsbühl → Aurach", info:"~25 min"}
      ],
      lugares: [
        { nombre: "Rothenburg - Plönlein (la esquina más fotografiada)", tipo: "monumento", coords: "49.3717,10.1825" },
        { nombre: "Rothenburg - Murallas caminables completas", tipo: "monumento", coords: "49.3786,10.1869" },
        { nombre: "Rothenburg - Marktplatz + Rathaus", tipo: "plaza", coords: "49.3781,10.1789" },
        { nombre: "Dinkelsbühl - Casco amurallado intacto", tipo: "monumento", coords: "49.0703,10.3175" },
        { nombre: "Dinkelsbühl - Münster St. Georg", tipo: "iglesia", coords: "49.0700,10.3186" },
      ]},

    { dia: 30, fecha: "19/10", diaSemana: "Lun", pais: "Alemania", ciudad: "Núremberg (con tíos)", emoji: "🇩🇪",
      plan: "Día completo en Núremberg con los tíos. ALTERNATIVA: Stuttgart (~2hs cada tramo, día más largo).",
      transportes: [
        {tipo:"auto", desc:"Aurach → Núremberg", info:"~45 min"},
        {tipo:"auto", desc:"Núremberg → Aurach", info:"~45 min"}
      ],
      lugares: [
        { nombre: "Núremberg - Kaiserburg (Castillo Imperial)", tipo: "monumento", coords: "49.4583,11.0758" },
        { nombre: "Núremberg - Hauptmarkt + Schöner Brunnen", tipo: "plaza", coords: "49.4536,11.0775" },
        { nombre: "Núremberg - Weissgerbergasse (calle medieval)", tipo: "barrio", coords: "49.4551,11.0722" },
        { nombre: "Núremberg - Dokumentationszentrum Reichsparteitagsgelände", tipo: "museo", coords: "49.4325,11.1119" },
        { nombre: "Núremberg - Bratwursthäusle (salchichas originales)", tipo: "bar", coords: "49.4547,11.0764" },
      ]},

    // BERLÍN (20/10 - 22/10)

    { dia: 31, fecha: "20/10", diaSemana: "Mar", pais: "Alemania", ciudad: "Aurach → Berlín + Mitte", emoji: "🇩🇪",
      plan: "Salida temprano. Auto a Núremberg + ICE a Berlín (~3h10). Llegada ~mediodía. Tarde: Mitte histórico.",
      transportes: [
        {tipo:"auto", desc:"Aurach → Núremberg", info:"~45 min · salir temprano"},
        {tipo:"tren", desc:"Núremberg → Berlín", info:"3h10 · ICE · ~50€"}
      ],
      lugares: [
        { nombre: "Brandenburger Tor (la postal)", tipo: "monumento", coords: "52.5163,13.3777" },
        { nombre: "Reichstag cúpula (GRATIS, reservar online)", tipo: "monumento", coords: "52.5186,13.3761", booking: "https://www.bundestag.de/en/visittheBundestag/dome/registration" },
        { nombre: "Memorial al Holocausto (museo subterráneo gratis)", tipo: "monumento", coords: "52.5139,13.3789" },
        { nombre: "Gendarmenmarkt (la plaza más linda)", tipo: "plaza", coords: "52.5136,13.3925" },
        { nombre: "Bebelplatz (quema de libros 1933)", tipo: "plaza", coords: "52.5167,13.3936" },
      ]},

    { dia: 32, fecha: "21/10", diaSemana: "Mié", pais: "Alemania", ciudad: "Berlín - Muro + Isla de los Museos", emoji: "🇩🇪",
      plan: "Día completo: Checkpoint Charlie + East Side Gallery + Memorial del Muro + centro histórico y museos.",
      transportes: [],
      lugares: [
        { nombre: "Checkpoint Charlie", tipo: "monumento", coords: "52.5075,13.3903" },
        { nombre: "East Side Gallery (1.3km Muro pintado)", tipo: "monumento", coords: "52.5050,13.4396" },
        { nombre: "Memorial del Muro Bernauer Strasse (gratis)", tipo: "museo", coords: "52.5358,13.3886" },
        { nombre: "Museumsinsel / Neues Museum (Nefertiti)", tipo: "museo", coords: "52.5219,13.3964" },
        { nombre: "Berliner Dom", tipo: "iglesia", coords: "52.5191,13.4011" },
        { nombre: "Fernsehturm (torre TV 368m)", tipo: "monumento", coords: "52.5208,13.4094" },
        { nombre: "Hackescher Markt + Hackesche Höfe", tipo: "plaza", coords: "52.5239,13.4019" },
      ]},

    { dia: 33, fecha: "22/10", diaSemana: "Jue", pais: "Alemania → Italia", ciudad: "Berlín - Barrios + vuelo a Roma", emoji: "🇩🇪🇮🇹",
      plan: "Último día Berlín: Tempelhof + Kreuzberg + Prenzlauer Berg. Markthalle Neun tiene street food los jueves. Tarde/noche vuelo BER→FCO. Noche en Roma.",
      transportes: [
        {tipo:"vuelo", desc:"BER → FCO", info:"~2h15 · a confirmar horario y precio"}
      ],
      lugares: [
        { nombre: "Berlín - Tempelhof (ex aeropuerto, parque)", tipo: "naturaleza", coords: "52.4736,13.4014" },
        { nombre: "Kreuzberg - Markthalle Neun (street food jueves)", tipo: "mercado", coords: "52.5022,13.4214" },
        { nombre: "Kreuzberg - Oranienplatz (corazón multicultural)", tipo: "plaza", coords: "52.5028,13.4136" },
        { nombre: "Prenzlauer Berg - Kollwitzplatz (plaza + mercado)", tipo: "plaza", coords: "52.5378,13.4178" },
        { nombre: "Tiergarten + Siegessäule", tipo: "naturaleza", coords: "52.5145,13.3500" },
      ]},

    // ROMA VUELTA (22-23/10)

    { dia: 34, fecha: "23/10", diaSemana: "Vie", pais: "Italia → Argentina", ciudad: "Vuelo Roma → BsAs", emoji: "🇮🇹✈️",
      plan: "Aeropuerto FCO 10:00. Vuelo 13:05 → São Paulo 20:05. Escala NOCTURNA de 10h15 en GRU. Sale 24/10 06:20 → BsAs AEP 09:25.",
      transportes: [
        {tipo:"vuelo", desc:"LA8121 · FCO → GRU", info:"23/10 13:05 → 20:05 · 12h · B773"},
        {tipo:"escala", desc:"⚠️ Escala nocturna en São Paulo (GRU)", info:"10h15 · 23/10 20:05 → 24/10 06:20 · ver hotel day-use o VIP"},
        {tipo:"vuelo", desc:"LA8032 · GRU → AEP", info:"24/10 06:20 → 09:25 · 3h05 · A320"}
      ],
      lugares: []}

  ],

  // CLIMA HISTÓRICO POR CIUDAD (promedio sep-oct)
  // Datos basados en promedios climáticos de las ciudades del viaje
  clima: {
    "Fiumicino": { mes: "sep-oct", t: "20-26°C", t_noche: "14-17°C", dias_lluvia: "6-8 días", desc: "Templado y soleado. Posibles lluvias esporádicas. Llevar algo liviano." },
    "Roma": { mes: "sep-oct", t: "20-26°C", t_noche: "14-17°C", dias_lluvia: "6-8 días", desc: "Templado, ideal para caminar. Llevar chaqueta liviana para la noche." },
    "Dubrovnik": { mes: "sep-oct", t: "21-25°C", t_noche: "16-19°C", dias_lluvia: "7-9 días", desc: "Agua 23°C, ideal para playa e islas. El mejor mes para Adriático sin turismo masivo." },
    "Split": { mes: "sep-oct", t: "21-25°C", t_noche: "15-18°C", dias_lluvia: "6-8 días", desc: "Agua 22°C. Perfecto para Pakleni y las islas. Sin el caos de agosto." },
    "Hvar": { mes: "sep-oct", t: "21-25°C", t_noche: "16-19°C", dias_lluvia: "7-9 días", desc: "Agua 23°C. Las Pakleni están geniales. Poca gente comparado con agosto." },
    "Trogir": { mes: "sep-oct", t: "21-25°C", t_noche: "15-18°C", dias_lluvia: "6-8 días", desc: "Ideal para caminar el casco. Agua del mar todavía cálida." },
    "Plitvice": { mes: "oct", t: "12-16°C", t_noche: "5-8°C", dias_lluvia: "10-12 días", desc: "Fresco, posibles lluvias. Los colores del bosque en octubre son espectaculares. Llevá imperméable." },
    "Ljubljana": { mes: "oct", t: "12-17°C", t_noche: "5-9°C", dias_lluvia: "11-13 días", desc: "Fresco y lluvioso. Llevar abrigo y paraguas. La ciudad igual se disfruta." },
    "Bled": { mes: "oct", t: "10-15°C", t_noche: "3-7°C", dias_lluvia: "12-14 días", desc: "Frío y lluvioso en octubre pero los colores otoñales en el lago son únicos. Llegar temprano." },
    "Salzburgo": { mes: "oct", t: "9-15°C", t_noche: "4-7°C", dias_lluvia: "8-10 días", desc: "Fresco alpino. Abrigo y paraguas. Los Alpes pueden verse nevados desde la ciudad." },
    "Hallstatt": { mes: "oct", t: "8-14°C", t_noche: "3-6°C", dias_lluvia: "11-13 días", desc: "Zona de mucha lluvia. Si el día está despejado es INCREÍBLE. Revisá pronóstico antes." },
    "Grossglockner": { mes: "oct", t: "0-8°C", t_noche: "-3-2°C", dias_lluvia: "nieve posible", desc: "⚠️ Alta montaña. Puede nevar en octubre. Ruta puede cerrarse. VERIFICAR antes de ir. Abrigo pesado." },
    "Innsbruck": { mes: "oct", t: "8-15°C", t_noche: "3-6°C", dias_lluvia: "8-10 días", desc: "Alpino. Nordkette puede estar nublada abajo pero despejada arriba. Llevar capas." },
    "Viena": { mes: "oct", t: "10-16°C", t_noche: "5-8°C", dias_lluvia: "5-7 días", desc: "El mejor mes para Viena. Menos turistas, clima fresco pero agradable para caminar. Abrigo para la noche." },
    "Bratislava": { mes: "oct", t: "11-16°C", t_noche: "5-8°C", dias_lluvia: "5-6 días", desc: "Fresco y relativamente seco para la región. Ideal para caminar el casco." },
    "Praga": { mes: "oct", t: "9-14°C", t_noche: "4-7°C", dias_lluvia: "4-6 días", desc: "Octubre es bueno en Praga: poco lluvia, colores otoñales, sin el calor de verano." },
    "Berlín": { mes: "oct", t: "8-14°C", t_noche: "4-7°C", dias_lluvia: "6-8 días", desc: "Fresco pero vivible. Llevar abrigo para las noches de boliche. Los parques están hermosos en otoño." },
    "Aurach": { mes: "oct", t: "7-14°C", t_noche: "2-5°C", dias_lluvia: "7-9 días", desc: "Baviera en otoño: fresco, puede estar muy lindo con colores del bosque." },
    "Núremberg": { mes: "oct", t: "8-14°C", t_noche: "3-6°C", dias_lluvia: "7-9 días", desc: "Fresco. El Hauptmarkt y el casco medieval quedan preciosos en otoño." },
    "Rothenburg": { mes: "oct", t: "7-13°C", t_noche: "3-6°C", dias_lluvia: "7-9 días", desc: "Fresco pero ideal para el pueblo medieval. Los colores del otoño en las murallas son una postal." },
  },

  // RECURSOS DE TRANSPORTE
  transporteRecursos: {
    "Trenes": [
      { nombre: "ÖBB (Austria)", url: "https://www.oebb.at", desc: "Trenes Austria. Salzburgo, Innsbruck, Viena. Reservar 4-6 sem antes baja 30-40%." },
      { nombre: "RegioJet (Chequia/Eslovaquia)", url: "https://www.regiojet.com", desc: "El más barato Viena↔Praga, Praga↔Berlín. WiFi y café incluido." },
      { nombre: "Deutsche Bahn (Alemania)", url: "https://www.bahn.com", desc: "Trenes Alemania. Berlín↔Núremberg ICE 3hs." },
      { nombre: "Trenitalia (Italia)", url: "https://www.trenitalia.com", desc: "Leonardo Express FCO↔Termini cada 15min, 14€." },
      { nombre: "Slovenian Railways", url: "https://www.slo-zeleznice.si", desc: "Ljubljana↔Bled (1hs)." },
      { nombre: "HŽ (Croacia)", url: "https://www.hzpp.hr", desc: "Trenes Croacia (limitados, mejor bus)." },
    ],
    "Buses": [
      { nombre: "FlixBus", url: "https://www.flixbus.com", desc: "El más barato. Praga, Berlín, Croacia, todo Europa." },
      { nombre: "Arriba (Croacia)", url: "https://www.arriva.com.hr", desc: "Buses dentro de Croacia. Dubrovnik↔Split, Split↔Plitvice." },
      { nombre: "Postbus (Austria)", url: "https://www.postbus.at", desc: "Buses regionales Austria." },
    ],
    "Vuelos": [
      { nombre: "Ryanair", url: "https://www.ryanair.com", desc: "Low-cost. FCO↔DBV, NUE↔FCO. Cuidado con equipaje facturado." },
      { nombre: "ITA Airways", url: "https://www.ita-airways.com", desc: "Italia. Roma↔Dubrovnik, Roma↔Múnich." },
      { nombre: "Lufthansa", url: "https://www.lufthansa.com", desc: "Múnich↔Roma, Frankfurt." },
      { nombre: "easyJet", url: "https://www.easyjet.com", desc: "Berlín↔Roma directo desde 50€." },
      { nombre: "Skyscanner", url: "https://www.skyscanner.com", desc: "Comparador. Buscar 'mes entero' para mejor precio." },
      { nombre: "Google Flights", url: "https://www.google.com/flights", desc: "Comparador rápido. Histórico de precios." },
    ],
    "Ferries": [
      { nombre: "Jadrolinija", url: "https://www.jadrolinija.hr", desc: "Ferries estatales Croacia. Split↔Hvar 7€, Split↔Brač 10€." },
      { nombre: "Krilo / TP Line", url: "https://www.krilo.hr", desc: "Catamaranes rápidos Split↔Hvar 1hs (15€) vs ferry 2hs." },
    ],
    "Auto y otros": [
      { nombre: "Rentalcars", url: "https://www.rentalcars.com", desc: "Comparador alquiler de auto. Salzburgo 3 días ~75€/pers." },
      { nombre: "Kayak", url: "https://www.kayak.com", desc: "Comparador alquiler auto, vuelos y hoteles." },
      { nombre: "Omio", url: "https://www.omio.com", desc: "Comparador trenes/buses/vuelos en una sola búsqueda." },
      { nombre: "Rome2Rio", url: "https://www.rome2rio.com", desc: "Cómo ir de A a B con todas las opciones (tren/bus/vuelo/auto)." },
      { nombre: "Bolt / Uber", url: "https://bolt.eu", desc: "Taxis app en casi todas las ciudades del viaje." },
    ]
  }
};
