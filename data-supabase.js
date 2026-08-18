// ═══════════════════════════════════════════════
// DATA LAYER (Supabase or localStorage)
// ═══════════════════════════════════════════════
async function getTachados() {
  if (usingSupabase) {
    const { data } = await sb.from('tachados').select('id,done');
    const obj = {};
    (data || []).forEach(r => { obj[r.id] = r.done; });
    return obj;
  }
  return LS.get('tachados') || {};
}

async function setTachado(id, done) {
  if (usingSupabase) {
    await sb.from('tachados').upsert({ id, done }, { onConflict: 'id' });
  } else {
    const t = LS.get('tachados') || {};
    t[id] = done;
    LS.set('tachados', t);
  }
}

async function getLugarTextos() {
  if (usingSupabase) {
    const { data } = await sb.from('lugar_notas').select('id,texto');
    const obj = {};
    (data || []).forEach(r => { obj[r.id] = r.texto; });
    return obj;
  }
  return LS.get('lugarTextos') || {};
}

async function setLugarTexto(id, texto) {
  if (usingSupabase) {
    await sb.from('lugar_notas').upsert({ id, texto }, { onConflict: 'id' });
  } else {
    const t = LS.get('lugarTextos') || {};
    t[id] = texto;
    LS.set('lugarTextos', t);
  }
}

async function getLugaresCustom() {
  if (usingSupabase) {
    const { data } = await sb.from('lugares_custom').select('*').order('created_at', { ascending: true });
    const obj = {};
    (data || []).forEach(r => { (obj[r.dia] = obj[r.dia] || []).push(r); });
    return obj;
  }
  return LS.get('lugaresCustom') || {};
}

async function addLugarCustomDB(dia, nombre, tipo) {
  if (usingSupabase) {
    const { data } = await sb.from('lugares_custom').insert({ dia, nombre, tipo }).select();
    return data ? data[0] : { id: Date.now(), dia, nombre, tipo };
  } else {
    const all = LS.get('lugaresCustom') || {};
    const item = { id: Date.now(), dia, nombre, tipo };
    all[dia] = all[dia] || [];
    all[dia].push(item);
    LS.set('lugaresCustom', all);
    return item;
  }
}

async function updateLugarCustomDB(id, patch) {
  if (usingSupabase) {
    await sb.from('lugares_custom').update(patch).eq('id', id);
  } else {
    const all = LS.get('lugaresCustom') || {};
    Object.keys(all).forEach(k => {
      const idx = (all[k] || []).findIndex(x => x.id === id);
      if (idx >= 0) all[k][idx] = { ...all[k][idx], ...patch };
    });
    LS.set('lugaresCustom', all);
  }
}

async function deleteLugarCustomDB(id) {
  if (usingSupabase) {
    await sb.from('lugares_custom').delete().eq('id', id);
  } else {
    const all = LS.get('lugaresCustom') || {};
    Object.keys(all).forEach(k => { all[k] = (all[k] || []).filter(x => x.id !== id); });
    LS.set('lugaresCustom', all);
  }
}

// ── Orden de lugares por día (drag & drop) ──
async function getLugaresOrden() {
  if (usingSupabase) {
    try {
      const { data } = await sb.from('lugares_orden').select('*');
      const obj = {};
      (data || []).forEach(r => { obj[r.dia] = Array.isArray(r.orden) ? r.orden : []; });
      return obj;
    } catch { return {}; }
  }
  return LS.get('lugaresOrden') || {};
}

async function setLugarOrden(dia, orden) {
  lugaresOrden[dia] = orden;
  if (usingSupabase) {
    try {
      await sb.from('lugares_orden').upsert({ dia, orden, updated_at: new Date().toISOString() });
    } catch (err) { console.error('Error guardando orden:', err); }
  } else {
    const all = LS.get('lugaresOrden') || {};
    all[dia] = orden;
    LS.set('lugaresOrden', all);
  }
}

async function getLugaresBorrados() {
  if (usingSupabase) {
    const { data } = await sb.from('lugares_borrados').select('id');
    const obj = {};
    (data || []).forEach(r => { obj[r.id] = true; });
    return obj;
  }
  return LS.get('lugaresBorrados') || {};
}

async function setLugarBorrado(id) {
  if (usingSupabase) {
    await sb.from('lugares_borrados').upsert({ id }, { onConflict: 'id' });
  } else {
    const b = LS.get('lugaresBorrados') || {};
    b[id] = true;
    LS.set('lugaresBorrados', b);
  }
}

async function getFechasCustom() {
  if (usingSupabase) {
    const { data } = await sb.from('fechas_custom').select('*');
    const obj = {};
    (data || []).forEach(r => { obj[r.id] = { fecha: r.fecha, diaSemana: r.dia_semana }; });
    return obj;
  }
  return LS.get('fechasCustom') || {};
}

async function setFechaCustom(dia, fecha, diaSemana) {
  if (usingSupabase) {
    await sb.from('fechas_custom').upsert({ id: dia, fecha, dia_semana: diaSemana }, { onConflict: 'id' });
  } else {
    const f = LS.get('fechasCustom') || {};
    f[dia] = { fecha, diaSemana };
    LS.set('fechasCustom', f);
  }
}

function calcDiaSemana(fecha) {
  const partes = fecha.split('/');
  if (partes.length !== 2) return '';
  const d = parseInt(partes[0], 10), m = parseInt(partes[1], 10);
  if (!d || !m) return '';
  const WD = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const dt = new Date(2026, m - 1, d);
  return WD[dt.getDay()];
}

async function getNotas() {
  if (usingSupabase) {
    const { data } = await sb.from('notas').select('dia,nota');
    const obj = {};
    (data || []).forEach(r => { obj[r.dia] = r.nota; });
    return obj;
  }
  return LS.get('notas') || {};
}

async function setNota(dia, nota) {
  if (usingSupabase) {
    await sb.from('notas').upsert({ dia, nota }, { onConflict: 'dia' });
  } else {
    const n = LS.get('notas') || {};
    n[dia] = nota;
    LS.set('notas', n);
  }
}

async function getGastos() {
  if (usingSupabase) {
    const { data } = await sb.from('gastos').select('*').order('created_at', { ascending: true });
    return data || [];
  }
  return LS.get('gastos') || [];
}

async function addGasto(gasto) {
  if (usingSupabase) {
    const { data } = await sb.from('gastos').insert(gasto).select();
    return data ? data[0] : { ...gasto, id: Date.now() };
  } else {
    const arr = LS.get('gastos') || [];
    const item = { ...gasto, id: Date.now() };
    arr.push(item);
    LS.set('gastos', arr);
    return item;
  }
}

async function deleteGasto(id) {
  if (usingSupabase) {
    await sb.from('gastos').delete().eq('id', id);
  } else {
    const arr = (LS.get('gastos') || []).filter(g => g.id !== id);
    LS.set('gastos', arr);
  }
}

async function updateGasto(id, patch) {
  if (usingSupabase) {
    await sb.from('gastos').update(patch).eq('id', id);
  } else {
    const arr = LS.get('gastos') || [];
    const idx = arr.findIndex(g => String(g.id || g.created_at) === String(id));
    if (idx >= 0) { arr[idx] = { ...arr[idx], ...patch }; LS.set('gastos', arr); }
  }
}

async function getEquipaje() {
  if (usingSupabase) {
    const { data } = await sb.from('equipaje').select('*').order('id', { ascending: true });
    return data || [];
  }
  return LS.get('equipaje') || getDefaultEquipaje();
}

async function addEquipajeItem(item) {
  if (usingSupabase) {
    const { data } = await sb.from('equipaje').insert(item).select();
    return data ? data[0] : { ...item, id: Date.now() };
  } else {
    const arr = LS.get('equipaje') || getDefaultEquipaje();
    const it = { ...item, id: Date.now() };
    arr.push(it);
    LS.set('equipaje', arr);
    return it;
  }
}

async function toggleEquipajeItem(id, done) {
  if (usingSupabase) {
    await sb.from('equipaje').update({ done }).eq('id', id);
  } else {
    const arr = LS.get('equipaje') || [];
    const item = arr.find(i => i.id === id);
    if (item) { item.done = done; LS.set('equipaje', arr); }
  }
}

async function getReservas() {
  if (usingSupabase) {
    const { data } = await sb.from('reservas').select('*').order('fecha_orden', { ascending: true });
    return data || [];
  }
  return LS.get('reservas') || [];
}

async function addReserva(r) {
  if (usingSupabase) {
    const { data } = await sb.from('reservas').insert(r).select();
    return data ? data[0] : { ...r, id: Date.now() };
  } else {
    const arr = LS.get('reservas') || [];
    const item = { ...r, id: Date.now() };
    arr.push(item);
    LS.set('reservas', arr);
    return item;
  }
}

async function updateReserva(id, r) {
  if (usingSupabase) {
    await sb.from('reservas').update(r).eq('id', id);
  } else {
    const arr = LS.get('reservas') || [];
    const i = arr.findIndex(x => x.id === id);
    if (i >= 0) { arr[i] = { ...arr[i], ...r }; LS.set('reservas', arr); }
  }
}

async function deleteReserva(id) {
  if (usingSupabase) {
    await sb.from('reservas').delete().eq('id', id);
  } else {
    const arr = (LS.get('reservas') || []).filter(r => r.id !== id);
    LS.set('reservas', arr);
  }
}

async function deleteEquipajeItem(id) {
  if (usingSupabase) {
    await sb.from('equipaje').delete().eq('id', id);
  } else {
    const arr = (LS.get('equipaje') || []).filter(i => i.id !== id);
    LS.set('equipaje', arr);
  }
}

function getDefaultEquipaje() {
  return [
    { id: 1, item: 'Pasaporte (vigencia +6 meses)', categoria: 'documentos', done: false },
    { id: 2, item: 'Seguros de viaje', categoria: 'documentos', done: false },
    { id: 3, item: 'Copia DNI y pasaporte', categoria: 'documentos', done: false },
    { id: 4, item: 'Tickets vuelos impresos', categoria: 'documentos', done: false },
    { id: 5, item: 'Adaptador de enchufe europeo (tipo F)', categoria: 'tecnologia', done: false },
    { id: 6, item: 'Cargador celu + powerbank', categoria: 'tecnologia', done: false },
    { id: 7, item: 'Auriculares', categoria: 'tecnologia', done: false },
    { id: 8, item: 'Tarjeta SIM europea o eSIM', categoria: 'tecnologia', done: false },
    { id: 9, item: 'Ropa interior (7 días)', categoria: 'ropa', done: false },
    { id: 10, item: 'Campera impermeable', categoria: 'ropa', done: false },
    { id: 11, item: 'Abrigo (octubre Alpes = frío)', categoria: 'ropa', done: false },
    { id: 12, item: 'Zapatillas cómodas para caminar', categoria: 'ropa', done: false },
    { id: 13, item: 'Ropa de baño', categoria: 'ropa', done: false },
    { id: 14, item: 'Protector solar', categoria: 'salud', done: false },
    { id: 15, item: 'Botiquín básico + analgésicos', categoria: 'salud', done: false },
    { id: 16, item: 'Medicamentos personales', categoria: 'salud', done: false },
    { id: 17, item: 'Candado para hostel', categoria: 'otros', done: false },
    { id: 18, item: 'Bolsa reutilizable para mercado', categoria: 'otros', done: false },
  ];
}
