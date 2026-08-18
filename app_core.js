// ═══════════════════════════════════════════════
// GLOBAL STATE
// ═══════════════════════════════════════════════
let tachados = {};
let notas = {};
let lugarTextos = {};
let lugaresCustom = {};
let lugaresBorrados = {};
let fechasCustom = {};
let lugaresOrden = {};
let gastos = [];
let equipaje = [];
let currentFilter = 'all';

async function loadAllData() {
  tachados = await getTachados();
  notas = await getNotas();
  lugarTextos = await getLugarTextos();
  lugaresCustom = await getLugaresCustom();
  lugaresBorrados = await getLugaresBorrados();
  fechasCustom = await getFechasCustom();
  lugaresOrden = await getLugaresOrden();
  gastos = await getGastos();
  equipaje = await getEquipaje();
  reservas = await getReservas();
  await loadPresupuesto();
  renderDias();
  renderCiudades();
  renderTransport();
  renderWeather();
  renderFrases();
  renderEquipaje();
  renderGastos();
  renderBalance();
  renderReservas();
  populateDiaSelect();
  updateStats();
  // Load drive URL — hardcoded
  const dUrl = LS.get('drive_url') || 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ9xM9vX2p_Ux0I1_MN6lcQsvYbnXSes9z-_7jIXrRl9uIstGftrW2GQ1Pek2LkWdZq25y1AD4QthmG/pubhtml';
  document.getElementById('drive-url').value = dUrl;
  loadDriveIframe(dUrl);
  const loader = document.getElementById('app-loading');
  if (loader) { loader.style.opacity = '0'; setTimeout(() => loader.remove(), 320); }
}

// ═══════════════════════════════════════════════
// STATS
// ═══════════════════════════════════════════════
function updateStats() {
  const totalL = VIAJE.dias.reduce((s, d) => s + getLugaresCombinados(d.dia).length, 0);
  const done = Object.values(tachados).filter(Boolean).length;
  document.getElementById('stat-done').textContent = done;
  document.getElementById('stat-lugares').textContent = totalL;
  document.getElementById('progress-fill').style.width = (totalL ? done/totalL*100 : 0).toFixed(1) + '%';
  // Budget
  const total = gastos.reduce((s, g) => s + convertirMoneda(parseFloat(g.monto) || 0, g.moneda || 'EUR', (presupuesto.moneda === 'USD' ? 'USD' : 'EUR')), 0);
  const estimado = presupuesto.monto_estimado || 3500;
  const simbolo = presupuesto.moneda === 'USD' ? '$' : '€';
  document.getElementById('budget-estimado').textContent = estimado.toFixed(0) + simbolo;
  document.getElementById('budget-gastado').textContent = total.toFixed(0) + simbolo;
  document.getElementById('budget-restante').textContent = (estimado - total).toFixed(0) + simbolo;
  document.getElementById('budget-gastado').className = 'budget-amount ' + (total > estimado ? 'red' : 'green');
  document.getElementById('budget-restante').className = 'budget-amount ' + (estimado - total < 0 ? 'red' : 'green');
  const pct = estimado > 0 ? Math.min(100, total / estimado * 100) : 0;
  document.getElementById('budget-bar').style.width = pct + '%';
  document.getElementById('budget-bar').style.background = total > estimado ? 'var(--red)' : 'var(--green)';
  renderPresupuesto(); // mantiene sincronizada la card del home con la de Gastos
  // Equipaje
  const equipDone = equipaje.filter(e => e.done).length;
  document.getElementById('equip-progress-text').textContent = `${equipDone}/${equipaje.length} ítems listos`;
  document.getElementById('budget-sync-status').textContent = usingSupabase ? '☁️ Compartido entre los dos' : '📱 Solo este celu';
}

// ═══════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════
const typeColor = t => ({ monumento:'#c8b8ff',iglesia:'#fbbf24',plaza:'#4ade80',mirador:'#60a5fa',naturaleza:'#34d399',museo:'#f472b6',bar:'#fb923c',ruinas:'#a78bfa',mercado:'#facc15','jardín':'#6ee7b7',calle:'#94a3b8',barrio:'#c084fc' }[t] || '#888');
const transportIcon = t => ({ tren:'🚆',bus:'🚌',vuelo:'✈️',taxi:'🚕',auto:'🚗',ferry:'⛴️',barco:'🛥️',sbahn:'🚇',escala:'⏱️',caminata:'🚶' }[t] || '🚆');
const mapsUrl = coords => `https://maps.google.com/maps?q=${coords}&t=m&z=16`;
const placeId = (dia, nombre) => `${dia}::${nombre}`;

function getLugaresCombinados(diaNum) {
  const dia = VIAJE.dias.find(d => d.dia === diaNum);
  if (!dia) return [];
  const originals = dia.lugares
    .filter(l => !lugaresBorrados[placeId(diaNum, l.nombre)])
    .map(l => ({ nombre: l.nombre, tipo: l.tipo, coords: l.coords, booking: l.booking, custom: false }));
  const customs = (lugaresCustom[diaNum] || []).map(c => ({ nombre: c.nombre, tipo: c.tipo || 'calle', coords: null, booking: null, custom: true, customId: c.id }));
  const combined = originals.concat(customs);
  // Aplicar orden guardado por drag & drop, si existe
  const orden = lugaresOrden[diaNum];
  if (orden && orden.length) {
    const idOf = l => l.custom ? `custom::${l.customId}` : placeId(diaNum, l.nombre);
    const pos = {};
    orden.forEach((id, i) => { pos[id] = i; });
    combined.sort((a, b) => {
      const pa = pos[idOf(a)], pb = pos[idOf(b)];
      if (pa === undefined && pb === undefined) return 0;
      if (pa === undefined) return 1;   // nuevos (sin orden) al final
      if (pb === undefined) return -1;
      return pa - pb;
    });
  }
  return combined;
}

// ═══════════════════════════════════════════════
// PLACE ITEM
// ═══════════════════════════════════════════════
function renderPlace(lugar, diaNum, hl) {
  const id = lugar.custom ? `custom::${lugar.customId}` : placeId(diaNum, lugar.nombre);
  const isDone = !!tachados[id];
  const textoActual = lugar.custom
    ? lugar.nombre
    : ((lugarTextos[id] !== undefined && lugarTextos[id] !== null && lugarTextos[id] !== '') ? lugarTextos[id] : lugar.nombre);
  let nombreHtml = textoActual;
  if (hl) {
    const re = new RegExp(`(${hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
    nombreHtml = nombreHtml.replace(re, '<mark>$1</mark>');
  }
  const div = document.createElement('div');
  div.className = 'place-item' + (isDone ? ' done' : '');
  div.dataset.id = id;
  div.dataset.dia = diaNum;
  div.innerHTML = `
    <div class="place-drag" title="Arrastrar para reordenar" aria-label="Arrastrar">⠿</div>
    <div class="place-check"><svg class="place-check-icon" viewBox="0 0 10 10" fill="none"><path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div class="place-type-dot" style="background:${typeColor(lugar.tipo)}"></div>
    <div class="place-name" contenteditable="true" spellcheck="false" data-original="${lugar.nombre.replace(/"/g,'&quot;')}">${nombreHtml}</div>
    ${lugar.coords ? `<a class="place-map" href="${mapsUrl(lugar.coords)}" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" fill="none" stroke="#60a5fa" stroke-width="1.5"><path d="M8 2C5.8 2 4 3.8 4 6c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z"/><circle cx="8" cy="6" r="1.3"/></svg></a>` : ''}
    ${lugar.booking ? `<a class="place-book" href="${lugar.booking}" target="_blank" rel="noopener" title="Reservar entrada">🎫</a>` : ''}
    <button class="place-del" title="Eliminar lugar" aria-label="Eliminar lugar">✕</button>
  `;
  div.addEventListener('click', async e => {
    if (e.target.closest('.place-map') || e.target.closest('.place-book') || e.target.closest('.place-del')) return;
    if (e.target.closest('.place-name')) return;
    e.stopPropagation();
    const newDone = !tachados[id];
    tachados[id] = newDone;
    div.classList.toggle('done', newDone);
    await setTachado(id, newDone);
    updateStats();
    updateDayCount(diaNum);
    toast(newDone ? '✓ Marcado' : 'Desmarcado');
  });

  const nameEl = div.querySelector('.place-name');
  nameEl.addEventListener('click', e => e.stopPropagation());
  nameEl.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); nameEl.blur(); }
  });
  nameEl.addEventListener('blur', async () => {
    const val = nameEl.textContent.trim();
    if (lugar.custom) {
      const finalVal = val === '' ? lugar.nombre : val;
      nameEl.textContent = finalVal;
      if (finalVal !== lugar.nombre) {
        const list = lugaresCustom[diaNum] || [];
        const item = list.find(x => x.id === lugar.customId);
        if (item) item.nombre = finalVal;
        lugar.nombre = finalVal;
        await updateLugarCustomDB(lugar.customId, { nombre: finalVal });
        toast('✓ Guardado');
      }
      return;
    }
    const original = nameEl.dataset.original;
    const toSave = (val === '') ? original : val;
    if (val === '') nameEl.textContent = original;
    if (toSave === original) {
      if (lugarTextos[id] !== undefined) {
        delete lugarTextos[id];
        await setLugarTexto(id, '');
      }
    } else if (toSave !== (lugarTextos[id] || original)) {
      lugarTextos[id] = toSave;
      await setLugarTexto(id, toSave);
      toast('✓ Nota guardada');
    }
  });

  const delBtn = div.querySelector('.place-del');
  delBtn.addEventListener('click', async e => {
    e.stopPropagation();
    if (!confirm(`¿Eliminar "${textoActual}"?`)) return;
    if (lugar.custom) {
      await deleteLugarCustomDB(lugar.customId);
      lugaresCustom[diaNum] = (lugaresCustom[diaNum] || []).filter(x => x.id !== lugar.customId);
    } else {
      const pid = placeId(diaNum, lugar.nombre);
      lugaresBorrados[pid] = true;
      await setLugarBorrado(pid);
    }
    if (document.getElementById(`places-${diaNum}`)) renderPlacesList(diaNum);
    if (document.getElementById('city-container')) renderCiudades();
    const searchInput = document.getElementById('search-input');
    if (searchInput && searchInput.value && document.getElementById('search-results-wrap').style.display !== 'none') {
      renderSearchResults(searchInput.value);
    }
    div.remove();
    updateDayCount(diaNum);
    updateStats();
    toast('Lugar eliminado');
  });

  return div;
}

// ═══════════════════════════════════════════════
// AGREGAR / LISTAR LUGARES POR DÍA
// ═══════════════════════════════════════════════
function renderPlacesList(diaNum) {
  const placesEl = document.getElementById(`places-${diaNum}`);
  if (!placesEl) return;
  placesEl.innerHTML = '';
  const combined = getLugaresCombinados(diaNum);
  combined.forEach(l => placesEl.appendChild(renderPlace(l, diaNum)));
  placesEl.appendChild(renderAddPlaceRow(diaNum));
  enableDragDrop(placesEl, diaNum);
}

// ═══════════════════════════════════════════════
// DRAG & DROP (mouse + touch unificado con Pointer Events)
// ═══════════════════════════════════════════════
function enableDragDrop(container, diaNum) {
  container.querySelectorAll('.place-item').forEach(item => {
    const handle = item.querySelector('.place-drag');
    if (!handle) return;

    handle.addEventListener('pointerdown', e => {
      e.preventDefault();
      const startY = e.clientY;
      let ghost = null, dragging = false;
      const item0 = item;
      const items = () => [...container.querySelectorAll('.place-item')];

      const clearMarks = () => items().forEach(it => it.classList.remove('drop-before','drop-after'));

      const onMove = ev => {
        const dy = ev.clientY - startY;
        if (!dragging && Math.abs(dy) < 5) return;
        if (!dragging) {
          dragging = true;
          item0.classList.add('dragging');
          // Ghost
          ghost = document.createElement('div');
          ghost.className = 'place-ghost';
          ghost.textContent = item0.querySelector('.place-name')?.textContent || 'Lugar';
          document.body.appendChild(ghost);
          try { handle.setPointerCapture(ev.pointerId); } catch {}
        }
        if (ghost) { ghost.style.left = (ev.clientX + 12) + 'px'; ghost.style.top = (ev.clientY - 10) + 'px'; }

        // Detectar sobre qué item está
        clearMarks();
        const others = items().filter(it => it !== item0);
        let target = null, after = false;
        for (const it of others) {
          const r = it.getBoundingClientRect();
          if (ev.clientY >= r.top && ev.clientY <= r.bottom) {
            target = it;
            after = ev.clientY > r.top + r.height / 2;
            break;
          }
        }
        if (target) target.classList.add(after ? 'drop-after' : 'drop-before');
        item0._dropTarget = target;
        item0._dropAfter = after;
      };

      const onUp = async ev => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        if (ghost) ghost.remove();
        item0.classList.remove('dragging');
        clearMarks();
        if (!dragging) return;

        const target = item0._dropTarget;
        if (target && target !== item0) {
          if (item0._dropAfter) target.after(item0);
          else target.before(item0);
          // Persistir nuevo orden
          const nuevoOrden = [...container.querySelectorAll('.place-item')].map(it => it.dataset.id);
          await setLugarOrden(diaNum, nuevoOrden);
          // Refrescar vistas dependientes sin recolapsar el día
          renderCiudades();
          toast('✓ Orden guardado');
        }
        item0._dropTarget = null;
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  });
}

function renderAddPlaceRow(diaNum) {
  const wrap = document.createElement('div');
  wrap.className = 'place-add-wrap';
  wrap.innerHTML = `
    <button class="place-add-toggle">＋ Agregar lugar</button>
    <div class="place-add-form" style="display:none">
      <input class="budget-input place-add-input" placeholder="Nombre del lugar…">
      <select class="budget-select place-add-select">
        <option value="calle">📍 Otro / calle</option>
        <option value="monumento">🏛️ Monumento</option>
        <option value="iglesia">⛪ Iglesia</option>
        <option value="plaza">🟢 Plaza</option>
        <option value="mirador">🔵 Mirador</option>
        <option value="naturaleza">🌿 Naturaleza</option>
        <option value="museo">🖼️ Museo</option>
        <option value="bar">🍺 Bar/café</option>
        <option value="ruinas">🏚️ Ruinas</option>
        <option value="mercado">🛍️ Mercado</option>
        <option value="jardín">🌷 Jardín</option>
        <option value="barrio">🏘️ Barrio</option>
      </select>
      <div class="place-add-actions">
        <button class="budget-btn place-add-save">Agregar</button>
        <button class="cat-btn place-add-cancel">Cancelar</button>
      </div>
    </div>
  `;
  const toggleBtn = wrap.querySelector('.place-add-toggle');
  const form = wrap.querySelector('.place-add-form');
  const input = wrap.querySelector('.place-add-input');
  const select = wrap.querySelector('.place-add-select');

  toggleBtn.addEventListener('click', () => {
    const show = form.style.display === 'none';
    form.style.display = show ? 'block' : 'none';
    toggleBtn.style.display = show ? 'none' : 'block';
    if (show) input.focus();
  });
  wrap.querySelector('.place-add-cancel').addEventListener('click', () => {
    form.style.display = 'none';
    toggleBtn.style.display = 'block';
    input.value = '';
  });
  const doSave = async () => {
    const nombre = input.value.trim();
    if (!nombre) { toast('Escribí un nombre'); return; }
    const tipo = select.value;
    const saved = await addLugarCustomDB(diaNum, nombre, tipo);
    lugaresCustom[diaNum] = lugaresCustom[diaNum] || [];
    lugaresCustom[diaNum].push(saved);
    renderPlacesList(diaNum);
    if (document.getElementById('city-container')) renderCiudades();
    const searchInput = document.getElementById('search-input');
    if (searchInput && searchInput.value && document.getElementById('search-results-wrap').style.display !== 'none') {
      renderSearchResults(searchInput.value);
    }
    updateDayCount(diaNum);
    updateStats();
    toast('✓ Lugar agregado');
  };
  wrap.querySelector('.place-add-save').addEventListener('click', doSave);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doSave(); } });

  return wrap;
}

function updateDayCount(diaNum) {
  const combined = getLugaresCombinados(diaNum);
  const done = combined.filter(l => !!tachados[l.custom ? `custom::${l.customId}` : placeId(diaNum, l.nombre)]).length;
  document.querySelectorAll(`[id="count-${diaNum}"]`).forEach(el => { el.textContent = `${done}/${combined.length}`; });
}

// ═══════════════════════════════════════════════
// DÍAS
// ═══════════════════════════════════════════════
function renderDias() {
  const container = document.getElementById('dias-container');
  container.innerHTML = '';
  let lastCountry = null;

  VIAJE.dias.forEach(dia => {
    const basePais = dia.pais.split(' →')[0].split('→')[0].split(' (')[0].trim();
    if (currentFilter !== 'all' && !dia.pais.includes(currentFilter)) return;

    if (lastCountry !== basePais) {
      const sep = document.createElement('div');
      sep.className = 'country-sep';
      sep.innerHTML = `<div class="country-sep-line"></div><div class="country-sep-label">${dia.emoji.replace(/✈️|→|🇦🇷/g,'').trim().slice(0,4) || '🌍'} ${basePais}</div><div class="country-sep-line"></div>`;
      container.appendChild(sep);
      lastCountry = basePais;
    }

    const combinedList = getLugaresCombinados(dia.dia);
    const done = combinedList.filter(l => !!tachados[l.custom ? `custom::${l.customId}` : placeId(dia.dia, l.nombre)]).length;
    const totalL = combinedList.length;
    const card = document.createElement('div');
    card.className = 'day-card';
    card.dataset.dia = dia.dia;

    const transportHtml = (dia.transportes && dia.transportes.length > 0) ?
      `<div class="day-transport">${dia.transportes.map(t => `<div class="transport-item"><span class="transport-icon">${transportIcon(t.tipo)}</span><span class="transport-desc">${t.desc}</span><span class="transport-info">${t.info}</span></div>`).join('')}</div>` : '';

    const nota = notas[dia.dia] || '';

    const fechaOverride = fechasCustom[dia.dia];
    const fechaShown = fechaOverride ? fechaOverride.fecha : dia.fecha;
    const diaSemanaShown = fechaOverride ? fechaOverride.diaSemana : dia.diaSemana;

    card.innerHTML = `
      <div class="day-header">
        <div class="day-num">D${dia.dia}</div>
        <div class="day-date" contenteditable="true" spellcheck="false" title="Tocá para editar la fecha">${fechaShown}</div>
        <div class="day-emoji">${dia.emoji.replace(/→|✈️/g,'').trim().slice(0,2)}</div>
        <div class="day-info">
          <div class="day-city">${dia.ciudad}</div>
          <div class="day-pais" id="day-pais-${dia.dia}">${diaSemanaShown} · ${dia.pais}</div>
        </div>
        <div class="day-count" id="count-${dia.dia}">${done}/${totalL}</div>
        <div class="day-chevron">›</div>
      </div>
      <div class="day-plan">${dia.plan}</div>
      ${transportHtml}
      <div class="day-places" id="places-${dia.dia}"></div>
      <div class="day-note-section">
        <div class="note-label">📝 Notas del día ${usingSupabase ? '(compartidas)' : '(solo este celu)'}</div>
        <textarea class="note-textarea" id="nota-${dia.dia}" placeholder="Anotá algo sobre este día..." rows="2">${nota}</textarea>
        <div class="note-saving" id="note-saving-${dia.dia}"></div>
      </div>
    `;

    card.querySelector('.day-header').addEventListener('click', () => toggleDay(dia.dia));
    container.appendChild(card);

    const dateEl = card.querySelector('.day-date');
    dateEl.addEventListener('click', e => e.stopPropagation());
    dateEl.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); dateEl.blur(); }
    });
    dateEl.addEventListener('blur', async () => {
      const val = dateEl.textContent.trim();
      if (!/^\d{1,2}\/\d{1,2}$/.test(val)) {
        toast('Formato inválido, usá dd/mm');
        dateEl.textContent = fechaShown;
        return;
      }
      const norm = val.split('/').map(p => p.padStart(2, '0')).join('/');
      if (norm === dia.fecha && fechasCustom[dia.dia]) {
        delete fechasCustom[dia.dia];
        await setFechaCustom(dia.dia, dia.fecha, dia.diaSemana);
        dateEl.textContent = norm;
      } else if (norm !== fechaShown) {
        const nuevoDiaSemana = calcDiaSemana(norm);
        fechasCustom[dia.dia] = { fecha: norm, diaSemana: nuevoDiaSemana };
        await setFechaCustom(dia.dia, norm, nuevoDiaSemana);
        dateEl.textContent = norm;
        const paisEl = document.getElementById(`day-pais-${dia.dia}`);
        if (paisEl) paisEl.textContent = `${nuevoDiaSemana} · ${dia.pais}`;
        toast('✓ Fecha actualizada');
      } else {
        dateEl.textContent = norm;
      }
    });

    // Note autosave
    const ta = card.querySelector(`#nota-${dia.dia}`);
    let saveTimer;
    ta.addEventListener('input', () => {
      clearTimeout(saveTimer);
      document.getElementById(`note-saving-${dia.dia}`).textContent = 'escribiendo...';
      saveTimer = setTimeout(async () => {
        notas[dia.dia] = ta.value;
        await setNota(dia.dia, ta.value);
        document.getElementById(`note-saving-${dia.dia}`).textContent = '✓ guardado';
        setTimeout(() => {
          const el = document.getElementById(`note-saving-${dia.dia}`);
          if (el) el.textContent = '';
        }, 2000);
      }, 800);
    });
  });
}

function toggleDay(diaNum) {
  const card = document.querySelector(`.day-card[data-dia="${diaNum}"]`);
  if (!card) return;
  const placesEl = document.getElementById(`places-${diaNum}`);
  const isOpen = card.classList.contains('open');
  if (!isOpen && placesEl) {
    renderPlacesList(diaNum);
  }
  card.classList.toggle('open', !isOpen);
}

// ═══════════════════════════════════════════════
// BÚSQUEDA
// ═══════════════════════════════════════════════
function renderSearchResults(term) {
  const wrap = document.getElementById('search-results-wrap');
  const defView = document.getElementById('dias-default-view');
  const resultsEl = document.getElementById('search-results');
  const countEl = document.getElementById('search-count');

  if (!term || term.length < 2) {
    wrap.style.display = 'none';
    defView.style.display = 'block';
    return;
  }
  wrap.style.display = 'block';
  defView.style.display = 'none';

  const t = term.toLowerCase();
  const results = [];
  VIAJE.dias.forEach(dia => {
    const combined = getLugaresCombinados(dia.dia);
    const matches = combined.filter(l => l.nombre.toLowerCase().includes(t));
    if (matches.length > 0 || dia.ciudad.toLowerCase().includes(t)) {
      results.push({ dia, matches: matches.length > 0 ? matches : combined.slice(0,3) });
    }
  });

  const total = results.reduce((s, r) => s + r.matches.length, 0);
  countEl.textContent = `${total} lugares · ${results.length} días`;
  resultsEl.innerHTML = '';

  if (results.length === 0) {
    resultsEl.innerHTML = `<div class="search-result-empty">Sin resultados para "${term}"</div>`;
    return;
  }

  results.forEach(r => {
    const block = document.createElement('div');
    block.className = 'search-result-day';
    const emoji = r.dia.emoji.replace(/→|✈️/g,'').trim().slice(0,2);
    block.innerHTML = `<div class="search-result-day-head"><div class="day-num">D${r.dia.dia}</div><div class="day-date">${r.dia.fecha}</div><div style="font-size:14px">${emoji}</div><div style="flex:1;font-size:13px;font-weight:500">${r.dia.ciudad}</div></div>`;
    r.matches.forEach(l => block.appendChild(renderPlace(l, r.dia.dia, term)));
    resultsEl.appendChild(block);
  });
}

// ═══════════════════════════════════════════════
// CIUDADES
// ═══════════════════════════════════════════════
function renderCiudades() {
  const container = document.getElementById('city-container');
  container.innerHTML = '';
  const cities = {};
  VIAJE.dias.forEach(dia => {
    const combined = getLugaresCombinados(dia.dia);
    if (!combined.length) return;
    const key = dia.ciudad;
    if (!cities[key]) cities[key] = { ciudad: dia.ciudad, emoji: dia.emoji, dias: [], lugares: [] };
    cities[key].dias.push(dia.fecha);
    combined.forEach(l => {
      const dupKey = l.custom ? `custom::${l.customId}` : l.nombre;
      if (!cities[key].lugares.find(x => (x.custom ? `custom::${x.customId}` : x.nombre) === dupKey)) {
        cities[key].lugares.push({ ...l, diaNum: dia.dia });
      }
    });
  });
  Object.values(cities).forEach(city => {
    const section = document.createElement('div');
    section.className = 'city-section';
    const emoji = city.emoji.replace(/→|✈️/g,'').trim().slice(0,2);
    section.innerHTML = `<div class="city-section-header"><div style="font-size:16px">${emoji}</div><div class="city-name">${city.ciudad}</div><div class="city-dates">${[...new Set(city.dias)].join(' · ')}</div></div><div class="city-places-list"></div>`;
    container.appendChild(section);
    const list = section.querySelector('.city-places-list');
    city.lugares.forEach(l => list.appendChild(renderPlace(l, l.diaNum)));
  });
}

// ═══════════════════════════════════════════════
// PRESUPUESTO
// ═══════════════════════════════════════════════
function populateDiaSelect() {
  const sel = document.getElementById('gasto-dia');
  sel.innerHTML = '<option value="0">Sin día específico</option>';
  VIAJE.dias.forEach(d => {
    if (d.lugares.length > 0) {
      const opt = document.createElement('option');
      opt.value = d.dia;
      opt.textContent = `D${d.dia} ${d.fecha} — ${d.ciudad.slice(0,25)}`;
      sel.appendChild(opt);
    }
  });
}

async function agregarGasto() {
  const desc = document.getElementById('gasto-desc').value.trim();
  const monto = parseFloat(document.getElementById('gasto-monto').value);
  const moneda = document.getElementById('gasto-moneda').value;
  const cat = document.getElementById('gasto-cat').value;
  const dia = parseInt(document.getElementById('gasto-dia').value) || 0;
  const pagador = document.getElementById('gasto-pagador').value;
  const compartido = document.getElementById('gasto-compartido').value === 'true';
  const editId = document.getElementById('gasto-edit-id').value;

  if (!desc || !monto || monto <= 0) { toast('Completá descripción y monto'); return; }

  const btn = document.getElementById('gasto-add-btn');
  if (btn.disabled) return;
  btn.disabled = true; btn.textContent = editId ? 'Actualizando…' : 'Guardando…';
  try {
    if (editId) {
      const patch = { descripcion: desc, monto, moneda, categoria: cat, dia, pagado_por: pagador, compartido };
      await updateGasto(editId, patch);
      const g = gastos.find(x => String(x.id || x.created_at) === String(editId));
      if (g) Object.assign(g, patch);
    } else {
      const gasto = { descripcion: desc, monto, moneda, categoria: cat, dia, pagado_por: pagador, compartido, created_at: new Date().toISOString() };
      const saved = await addGasto(gasto);
      gastos.push(saved);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = '+ Agregar';
  }

  cancelarEdicionGasto();
  renderGastos();
  renderBalance();
  renderPresupuesto();
  updateStats();
  toast(editId ? '✓ Gasto actualizado' : '✓ Gasto agregado');
}

function editarGasto(id) {
  const g = gastos.find(x => String(x.id || x.created_at) === String(id));
  if (!g) return;
  document.getElementById('gasto-desc').value = g.descripcion || '';
  document.getElementById('gasto-monto').value = g.monto || '';
  document.getElementById('gasto-moneda').value = g.moneda || 'EUR';
  document.getElementById('gasto-cat').value = g.categoria || 'otro';
  document.getElementById('gasto-dia').value = g.dia || 0;
  document.getElementById('gasto-pagador').value = g.pagado_por || 'Seba';
  document.getElementById('gasto-compartido').value = (g.compartido === false) ? 'false' : 'true';
  document.getElementById('gasto-edit-id').value = g.id || g.created_at;
  const btn = document.getElementById('gasto-add-btn');
  btn.textContent = '✓ Guardar cambios';
  document.getElementById('gasto-cancel-edit').style.display = 'inline-block';
  document.getElementById('gasto-desc').scrollIntoView({ behavior: 'smooth', block: 'center' });
  document.getElementById('gasto-desc').focus();
}

function cancelarEdicionGasto() {
  document.getElementById('gasto-desc').value = '';
  document.getElementById('gasto-monto').value = '';
  document.getElementById('gasto-edit-id').value = '';
  const btn = document.getElementById('gasto-add-btn');
  if (btn) btn.textContent = '+ Agregar';
  const cancel = document.getElementById('gasto-cancel-edit');
  if (cancel) cancel.style.display = 'none';
}

// RESERVAS
let reservas = [];

const RES_ICONS = { alojamiento:'🏠', bus:'🚌', vuelo:'✈️', tren:'🚆', ferry:'⛴️', auto:'🚗', taxi:'🚖' };

function fmtDate(iso) {
  if (!iso) return '';
  const [y,m,d] = iso.split('-');
  return `${d}/${m}`;
}
function dayLabel(iso) {
  if (!iso) return 'Sin fecha';
  const [y,m,d] = iso.split('-');
  const dt = new Date(+y, +m-1, +d);
  const ds = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'][dt.getDay()];
  return `${ds} · ${d}/${m}`;
}

function renderReservas() {
  const cont = document.getElementById('reservas-container');
  if (!cont) return;
  const sorted = [...reservas].sort((a,b) => (a.fecha_orden||'').localeCompare(b.fecha_orden||''));

  // KPIs
  document.getElementById('rk-count').textContent = sorted.length;
  document.getElementById('rk-aloj').textContent = sorted.filter(r => r.tipo === 'alojamiento').length;
  document.getElementById('rk-trans').textContent = sorted.filter(r => r.tipo === 'transporte').length;

  if (!sorted.length) {
    cont.innerHTML = '<div class="reserva-empty">Todavía no cargaste reservas.<br><br>Tocá <b>＋ Agregar reserva</b> para empezar.<br><br><button class="cat-btn" onclick="seedReservas()" style="padding:8px 14px;margin-top:4px">📥 Cargar las 5 que ya sabemos</button></div>';
    return;
  }

  // Group by fecha_orden (YYYY-MM-DD)
  const groups = {};
  sorted.forEach(r => {
    const key = r.fecha_orden || 'sin';
    if (!groups[key]) groups[key] = [];
    groups[key].push(r);
  });

  cont.innerHTML = Object.keys(groups).sort().map(key => {
    const items = groups[key];
    const cityLabel = items.find(r => r.ciudad)?.ciudad || items.find(r => r.destino)?.destino || '';
    return `
      <div class="reserva-day">
        <div class="reserva-day-head">
          <div class="reserva-day-date">${dayLabel(key)}</div>
          <div class="reserva-day-city">${cityLabel}</div>
          <div class="reserva-day-count">${items.length} ${items.length===1?'reserva':'reservas'}</div>
        </div>
        ${items.map(r => renderReservaItem(r)).join('')}
      </div>`;
  }).join('');
}

function esc(s) { return (s||'').toString().replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function renderReservaItem(r) {
  const isAloj = r.tipo === 'alojamiento';
  const icon = isAloj ? '🏠' : (RES_ICONS[r.medio] || '🚌');
  let title, sub, meta;
  if (isAloj) {
    title = esc(r.nombre || 'Alojamiento');
    sub = `${esc(r.ciudad || '')} · ${fmtDate(r.fecha1)} → ${fmtDate(r.fecha2)}`;
    meta = r.precio ? esc(r.precio) : '';
  } else {
    title = `${esc(r.origen || '')} → ${esc(r.destino || '')}`;
    sub = `${esc(r.nombre || '')}${r.horario ? ' · '+esc(r.horario) : ''}`;
    meta = r.precio ? esc(r.precio) : '';
  }
  return `
    <div class="reserva-item">
      <div class="reserva-icon">${icon}</div>
      <div class="reserva-body">
        <div class="reserva-title">${title}</div>
        <div class="reserva-sub">${sub}</div>
        ${meta ? `<div class="reserva-meta">${meta}</div>` : ''}
        ${r.notas ? `<div class="reserva-notes">${esc(r.notas)}</div>` : ''}
        ${r.archivo_url ? `<div style="margin-top:6px"><a href="${r.archivo_url}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;background:var(--bg3);border:1px solid var(--border2);border-radius:6px;color:var(--accent);text-decoration:none;font-size:11px">📎 ${esc(r.archivo_nombre || 'Ver archivo')}</a></div>` : ''}
      </div>
      <div class="reserva-actions">
        <button class="reserva-btn" onclick="editReserva(${r.id})" aria-label="Editar">✎</button>
        <button class="reserva-btn del" onclick="delReserva(${r.id})" aria-label="Borrar">✕</button>
      </div>
    </div>`;
}

function toggleReservaForm() {
  const w = document.getElementById('reserva-form-wrap');
  const btn = document.getElementById('reserva-add-toggle');
  const isOpen = w.style.display !== 'none';
  if (isOpen) {
    w.style.display = 'none';
    btn.textContent = '＋ Agregar reserva';
    document.getElementById('r-edit-id').value = '';
    clearReservaForm();
  } else {
    w.style.display = 'block';
    btn.textContent = 'Ocultar formulario';
    setReservaTipo('alojamiento');
    w.scrollIntoView({behavior:'smooth', block:'center'});
  }
}

function cancelReservaForm() {
  const w = document.getElementById('reserva-form-wrap');
  const btn = document.getElementById('reserva-add-toggle');
  w.style.display = 'none';
  btn.textContent = '＋ Agregar reserva';
  document.getElementById('r-edit-id').value = '';
  clearReservaForm();
}

function clearReservaForm() {
  ['r-nombre','r-ciudad','r-fecha1','r-fecha2','r-precio','r-origen','r-destino','r-fecha-t','r-horario','r-precio-t','r-notas','r-archivo'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  const info = document.getElementById('r-archivo-info'); if (info) info.textContent = '';
}

function setReservaTipo(tipo) {
  document.getElementById('r-tipo').value = tipo;
  document.querySelectorAll('.r-tipo-btn').forEach(b => b.classList.toggle('active', b.dataset.tipo === tipo));
  document.getElementById('r-fields-aloj').style.display = tipo === 'alojamiento' ? 'block' : 'none';
  document.getElementById('r-fields-trans').style.display = tipo === 'transporte' ? 'block' : 'none';
}

async function submitReserva() {
  const tipo = document.getElementById('r-tipo').value;
  const nombre = document.getElementById('r-nombre').value.trim();
  const notas = document.getElementById('r-notas').value.trim();
  const editId = document.getElementById('r-edit-id').value;
  const archivoInput = document.getElementById('r-archivo');
  const archivoFile = archivoInput && archivoInput.files[0];

  if (!nombre) { toast('Falta el nombre'); return; }

  let payload = { tipo, nombre, notas };
  if (tipo === 'alojamiento') {
    payload.ciudad = document.getElementById('r-ciudad').value.trim();
    payload.fecha1 = document.getElementById('r-fecha1').value;
    payload.fecha2 = document.getElementById('r-fecha2').value;
    payload.precio = document.getElementById('r-precio').value.trim();
    payload.fecha_orden = payload.fecha1 || '';
  } else {
    payload.origen = document.getElementById('r-origen').value.trim();
    payload.destino = document.getElementById('r-destino').value.trim();
    payload.medio = document.getElementById('r-medio').value;
    payload.horario = document.getElementById('r-horario').value.trim();
    payload.precio = document.getElementById('r-precio-t').value.trim();
    payload.fecha_orden = document.getElementById('r-fecha-t').value || '';
  }

  // Upload archivo si hay
  if (archivoFile) {
    if (!usingSupabase) {
      toast('⚠️ Conectá Supabase para adjuntar archivos');
    } else {
      const btn = document.getElementById('reserva-submit-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Subiendo archivo…'; }
      try {
        const ext = (archivoFile.name.split('.').pop() || 'bin').toLowerCase();
        const filename = `${Date.now()}_${Math.random().toString(36).slice(2,8)}.${ext}`;
        const { data, error } = await sb.storage.from('reservas-archivos').upload(filename, archivoFile, {
          cacheControl: '3600', upsert: false, contentType: archivoFile.type || undefined
        });
        if (error) throw error;
        const { data: urlData } = sb.storage.from('reservas-archivos').getPublicUrl(filename);
        payload.archivo_url = urlData.publicUrl;
        payload.archivo_nombre = archivoFile.name;
        payload.archivo_tipo = archivoFile.type;
      } catch (err) {
        console.error('Error subiendo archivo:', err);
        const msg = (err && err.message) ? err.message : 'error desconocido';
        if (/bucket/i.test(msg) || /not found/i.test(msg)) {
          alert('No se pudo subir el archivo: el bucket "reservas-archivos" no existe en Supabase.\n\nCorré el script supabase_storage_setup.sql en el SQL Editor y volvé a intentar.');
        } else if (/policy|permission|row-level|unauthorized|403/i.test(msg)) {
          alert('No se pudo subir el archivo: faltan permisos (policies) en el bucket.\n\nCorré supabase_storage_setup.sql en el SQL Editor.');
        } else {
          alert('No se pudo subir el archivo: ' + msg);
        }
        if (btn) { btn.disabled = false; btn.textContent = 'Guardar reserva'; }
        return; // No guardar la reserva a medias si el usuario quería adjuntar
      }
      if (btn) { btn.disabled = false; btn.textContent = 'Guardar reserva'; }
    }
  }

  if (editId) {
    const id = +editId;
    await updateReserva(id, payload);
    const i = reservas.findIndex(x => x.id === id);
    if (i >= 0) reservas[i] = { ...reservas[i], ...payload };
    toast('Reserva actualizada');
  } else {
    const saved = await addReserva(payload);
    reservas.push(saved);
    toast('Reserva agregada');
  }
  cancelReservaForm();
  renderReservas();
}

function editReserva(id) {
  const r = reservas.find(x => x.id === id);
  if (!r) return;
  const w = document.getElementById('reserva-form-wrap');
  const btn = document.getElementById('reserva-add-toggle');
  w.style.display = 'block';
  btn.textContent = 'Ocultar formulario';
  document.getElementById('r-edit-id').value = r.id;
  setReservaTipo(r.tipo);
  document.getElementById('r-nombre').value = r.nombre || '';
  document.getElementById('r-notas').value = r.notas || '';
  if (r.tipo === 'alojamiento') {
    document.getElementById('r-ciudad').value = r.ciudad || '';
    document.getElementById('r-fecha1').value = r.fecha1 || '';
    document.getElementById('r-fecha2').value = r.fecha2 || '';
    document.getElementById('r-precio').value = r.precio || '';
  } else {
    document.getElementById('r-origen').value = r.origen || '';
    document.getElementById('r-destino').value = r.destino || '';
    document.getElementById('r-medio').value = r.medio || 'bus';
    document.getElementById('r-horario').value = r.horario || '';
    document.getElementById('r-precio-t').value = r.precio || '';
    document.getElementById('r-fecha-t').value = r.fecha_orden || '';
  }
  w.scrollIntoView({behavior:'smooth', block:'center'});
}

async function delReserva(id) {
  const r = reservas.find(x => x.id === id);
  if (!r) return;
  if (!confirm(`¿Borrar "${r.nombre}"?`)) return;
  await deleteReserva(id);
  reservas = reservas.filter(x => x.id !== id);
  renderReservas();
  toast('Reserva borrada');
}

async function seedReservas() {
  if (reservas.length > 0) { toast('Ya hay reservas cargadas'); return; }
  if (!confirm('Cargar las 5 reservas que ya sabemos (Fiumicino, Dubrovnik, Split + 2 buses)?')) return;
  const seed = [
    { tipo:'alojamiento', nombre:'Podere Monfalcone guest house', ciudad:'Fiumicino', fecha1:'2026-09-23', fecha2:'2026-09-24', fecha_orden:'2026-09-23', precio:'ARS 109.725', notas:'Confirmada' },
    { tipo:'alojamiento', nombre:'Guest House Bridge View', ciudad:'Dubrovnik', fecha1:'2026-09-24', fecha2:'2026-09-27', fecha_orden:'2026-09-24', precio:'ARS 266.643', notas:'No reembolsable · Confirmada' },
    { tipo:'alojamiento', nombre:'Split Central Guesthouse', ciudad:'Split', fecha1:'2026-09-27', fecha2:'2026-09-30', fecha_orden:'2026-09-27', precio:'ARS 255.650', notas:'Confirmada' },
    { tipo:'transporte', nombre:'Prijevoz Knežević', origen:'Split', destino:'Plitvička Jezera', medio:'bus', horario:'07:00 → 10:30', fecha_orden:'2026-09-30', precio:'€19,99', notas:'Autobús directo · 3h 30min' },
    { tipo:'transporte', nombre:'FlixBus', origen:'Plitvička Jezera', destino:'Ljubljana', medio:'bus', horario:'17:15 → 22:30', fecha_orden:'2026-09-30', precio:'€31,97', notas:'1 transbordo · 5h 15min' },
  ];
  for (const r of seed) {
    const saved = await addReserva(r);
    reservas.push(saved);
  }
  renderReservas();
  toast('5 reservas cargadas');
}

function renderGastos() {
  const container = document.getElementById('gastos-container');
  container.innerHTML = '';

  const catIcons = { entrada:'🎫', comida:'🍽️', transporte:'🚆', alojamiento:'🏠', compras:'🛍️', otro:'📌' };

  // Group by day
  const byDay = {};
  gastos.forEach(g => {
    const key = g.dia || 0;
    if (!byDay[key]) byDay[key] = [];
    byDay[key].push(g);
  });

  // Sort: day 0 last
  const keys = Object.keys(byDay).sort((a,b) => {
    if (a === '0') return 1;
    if (b === '0') return -1;
    return parseInt(a) - parseInt(b);
  });

  keys.forEach(diaKey => {
    const items = byDay[diaKey];
    const total = items.reduce((s, g) => s + convertirMoneda(parseFloat(g.monto) || 0, g.moneda || 'EUR', 'EUR'), 0);
    const diaInfo = diaKey !== '0' ? VIAJE.dias.find(d => d.dia === parseInt(diaKey)) : null;
    const label = diaInfo ? `D${diaInfo.dia} ${diaInfo.fecha} — ${diaInfo.ciudad.slice(0,30)}` : 'Sin día específico';

    const section = document.createElement('div');
    section.className = 'budget-day-section';
    section.innerHTML = `<div class="budget-day-label"><span>${label}</span><span class="budget-day-total">${total.toFixed(0)}€</span></div>`;

    items.forEach(g => {
      const entry = document.createElement('div');
      entry.className = 'budget-entry' + (g.liquidado ? ' liquidado' : '');
      const compartTag = g.compartido === false ? `👤 ${g.pagado_por || '?'}` : `🤝 ${g.pagado_por || '?'} pagó`;
      const liquidTag = (g.compartido !== false && g.liquidado) ? ` · <span style="color:var(--green)">✓ ya saldado</span>` : '';
      const esUSD = g.moneda === 'USD';
      const simbolo = esUSD ? '$' : '€';
      const equiv = esUSD ? ` <span style="font-size:10px;color:var(--text3)">≈${convertirMoneda(parseFloat(g.monto)||0,'USD','EUR').toFixed(0)}€</span>` : '';
      const liquidBtn = g.compartido !== false
        ? `<button class="budget-entry-liquid ${g.liquidado ? 'active' : ''}" aria-label="${g.liquidado ? 'Marcar como pendiente' : 'Marcar como saldado'}" title="${g.liquidado ? 'Ya saldado — tap para revertir' : 'Marcar como ya saldado (no cuenta en el balance)'}" onclick="toggleLiquidado('${g.id || g.created_at}')">${g.liquidado ? '✓' : '○'}</button>`
        : '';
      entry.innerHTML = `
        <div class="budget-entry-desc">${catIcons[g.categoria] || '📌'} ${g.descripcion}<br><span style="font-size:10px;color:var(--text3)">${compartTag}${liquidTag}</span></div>
        <div class="budget-entry-cat">${g.categoria}</div>
        <div class="budget-entry-amount">${parseFloat(g.monto).toFixed(0)}${simbolo}${equiv}</div>
        ${liquidBtn}
        <button class="budget-entry-edit" aria-label="Editar gasto ${(g.descripcion||'').replace(/"/g,'')}" onclick="editarGasto('${g.id || g.created_at}')">✎</button>
        <button class="budget-entry-del" aria-label="Borrar gasto ${(g.descripcion||'').replace(/"/g,'')}" onclick="borrarGasto('${g.id || g.created_at}')">×</button>
      `;
      section.appendChild(entry);
    });
    container.appendChild(section);
  });

  if (gastos.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text3);font-size:13px">Sin gastos registrados aún</div>`;
  }
}

async function toggleLiquidado(id) {
  const g = gastos.find(x => String(x.id || x.created_at) === String(id));
  if (!g) return;
  const nuevo = !g.liquidado;
  g.liquidado = nuevo;
  await updateGasto(id, { liquidado: nuevo });
  renderGastos();
  renderBalance();
  toast(nuevo ? '✓ Marcado como saldado' : 'Vuelve a contar en el balance');
}

function renderBalance() {
  const el = document.getElementById('balance-detalle');

  const compartidosTodos = gastos.filter(g => g.compartido !== false);
  const compartidos = compartidosTodos.filter(g => !g.liquidado);
  const liquidados = compartidosTodos.filter(g => g.liquidado);

  // Convertir todos a EUR para cálculo
  const compartidosEnEUR = compartidos.map(g => ({
    ...g,
    montoEUR: g.moneda === 'USD' ? (parseFloat(g.monto) / cotizacionEUR_USD) : parseFloat(g.monto)
  }));
  
  const pagadoSebaEUR = compartidosEnEUR.filter(g => g.pagado_por === 'Seba').reduce((s,g) => s + (g.montoEUR||0), 0);
  const pagadoVilliEUR = compartidosEnEUR.filter(g => g.pagado_por === 'Villi').reduce((s,g) => s + (g.montoEUR||0), 0);
  const totalCompartidoEUR = pagadoSebaEUR + pagadoVilliEUR;
  const mitadEUR = totalCompartidoEUR / 2;
  const diferenciaEUR = pagadoSebaEUR - pagadoVilliEUR;
  
  // Convertir a USD
  const pagadoSebaUSD = pagadoSebaEUR * cotizacionEUR_USD;
  const pagadoVilliUSD = pagadoVilliEUR * cotizacionEUR_USD;
  const totalCompartidoUSD = totalCompartidoEUR * cotizacionEUR_USD;
  const mitadUSD = mitadEUR * cotizacionEUR_USD;
  const diferenciaUSD = diferenciaEUR * cotizacionEUR_USD;

  let saldoTxt = '';
  if (Math.abs(diferenciaEUR) < 0.01) {
    saldoTxt = `<div style="color:var(--green)">✓ Están a mano</div>`;
  } else if (diferenciaEUR > 0) {
    const debe = Math.abs(diferenciaEUR) / 2;
    saldoTxt = `<div><strong>Villi le debe a Seba:</strong><br>${debe.toFixed(2)}€  /  ${(debe * cotizacionEUR_USD).toFixed(2)}$</div>`;
  } else {
    const debe = Math.abs(diferenciaEUR) / 2;
    saldoTxt = `<div><strong>Seba le debe a Villi:</strong><br>${debe.toFixed(2)}€  /  ${(debe * cotizacionEUR_USD).toFixed(2)}$</div>`;
  }

  const personales = gastos.filter(g => g.compartido === false);
  const personalSeba = personales.filter(g => g.pagado_por === 'Seba').reduce((s,g) => s + (parseFloat(g.monto)||0), 0);
  const personalVilli = personales.filter(g => g.pagado_por === 'Villi').reduce((s,g) => s + (parseFloat(g.monto)||0), 0);

  const liquidadoEUR = liquidados.reduce((s,g) => s + convertirMoneda(parseFloat(g.monto)||0, g.moneda||'EUR', 'EUR'), 0);

  // Actualizar cards de segmentación por persona (arriba del form)
  const debeSeba = document.getElementById('persona-seba-pago');
  if (debeSeba) {
    document.getElementById('persona-seba-pago').textContent = pagadoSebaEUR.toFixed(0) + '€';
    document.getElementById('persona-villi-pago').textContent = pagadoVilliEUR.toFixed(0) + '€';
    document.getElementById('persona-seba-share').textContent = mitadEUR.toFixed(0) + '€';
    document.getElementById('persona-villi-share').textContent = mitadEUR.toFixed(0) + '€';
    // Color según si puso más o menos de lo que le tocaba
    document.getElementById('persona-seba-pago').className = 'budget-amount ' + (pagadoSebaEUR >= mitadEUR ? 'green' : 'neutral');
    document.getElementById('persona-villi-pago').className = 'budget-amount ' + (pagadoVilliEUR >= mitadEUR ? 'green' : 'neutral');
    // Card de balance/deuda
    const deudaEl = document.getElementById('persona-deuda');
    const deudaLabel = document.getElementById('persona-deuda-label');
    const deudaSub = document.getElementById('persona-deuda-sub');
    if (Math.abs(diferenciaEUR) < 0.01) {
      deudaLabel.textContent = 'Balance';
      deudaEl.textContent = '✓ A mano';
      deudaEl.className = 'budget-amount green';
      deudaSub.textContent = 'Están saldados';
    } else if (diferenciaEUR > 0) {
      const debe = Math.abs(diferenciaEUR) / 2;
      deudaLabel.textContent = 'Villi debe a Seba';
      deudaEl.textContent = debe.toFixed(0) + '€';
      deudaEl.className = 'budget-amount red';
      deudaSub.textContent = '≈ ' + (debe * cotizacionEUR_USD).toFixed(0) + '$';
    } else {
      const debe = Math.abs(diferenciaEUR) / 2;
      deudaLabel.textContent = 'Seba debe a Villi';
      deudaEl.textContent = debe.toFixed(0) + '€';
      deudaEl.className = 'budget-amount red';
      deudaSub.textContent = '≈ ' + (debe * cotizacionEUR_USD).toFixed(0) + '$';
    }
  }

  if (!el) return;
  el.innerHTML = `
    <div style="font-size:11px;color:var(--text3);margin-bottom:8px">1 EUR = ${cotizacionEUR_USD.toFixed(4)} USD</div>
    <div style="display:flex;justify-content:space-between;color:var(--text2);font-size:12px"><span>Seba pagó (compartido)</span><span>${pagadoSebaEUR.toFixed(2)}€ / ${pagadoSebaUSD.toFixed(2)}$</span></div>
    <div style="display:flex;justify-content:space-between;color:var(--text2);font-size:12px"><span>Villi pagó (compartido)</span><span>${pagadoVilliEUR.toFixed(2)}€ / ${pagadoVilliUSD.toFixed(2)}$</span></div>
    <div style="display:flex;justify-content:space-between;color:var(--text2);font-size:12px;margin-bottom:6px"><span>Total compartido</span><span>${totalCompartidoEUR.toFixed(2)}€ / ${totalCompartidoUSD.toFixed(2)}$ (÷2 = ${mitadEUR.toFixed(2)}€ / ${mitadUSD.toFixed(2)}$ c/u)</span></div>
    <div style="border-top:1px solid var(--border);padding-top:8px;margin-top:4px">${saldoTxt}</div>
    ${liquidados.length ? `<div style="font-size:11px;color:var(--green);margin-top:6px">✓ ${liquidados.length} gasto(s) ya saldado(s) — ${liquidadoEUR.toFixed(2)}€, no cuentan en el balance</div>` : ''}
    ${(personalSeba > 0 || personalVilli > 0) ? `<div style="border-top:1px solid var(--border);padding-top:8px;margin-top:8px;font-size:11px;color:var(--text3)">Gastos personales (no se dividen): Seba ${personalSeba.toFixed(2)} · Villi ${personalVilli.toFixed(2)}</div>` : ''}
  `;
}

async function borrarGasto(id) {
  const g = gastos.find(x => String(x.id || x.created_at) === String(id));
  if (g && !confirm(`¿Borrar "${g.descripcion}"?`)) return;
  await deleteGasto(id);
  gastos = gastos.filter(x => String(x.id || x.created_at) !== String(id));
  renderGastos();
  renderBalance();
  renderPresupuesto();
  updateStats();
  toast('Gasto eliminado');
}

// ═══════════════════════════════════════════════
// EQUIPAJE
// ═══════════════════════════════════════════════
async function agregarEquipaje() {
  const input = document.getElementById('equip-input');
  const cat = document.getElementById('equip-cat').value;
  const item = input.value.trim();
  if (!item) return;
  const saved = await addEquipajeItem({ item, categoria: cat, done: false });
  equipaje.push(saved);
  input.value = '';
  renderEquipaje();
  updateStats();
}

function renderEquipaje() {
  const container = document.getElementById('equipaje-container');
  container.innerHTML = '';

  const cats = { documentos: '📄 Documentos', ropa: '👕 Ropa', tecnologia: '🔌 Tecnología', salud: '💊 Salud', otros: '📦 Otros' };
  const byCat = {};
  equipaje.forEach(e => {
    const c = e.categoria || 'otros';
    if (!byCat[c]) byCat[c] = [];
    byCat[c].push(e);
  });

  Object.entries(cats).forEach(([cat, label]) => {
    if (!byCat[cat]) return;
    const section = document.createElement('div');
    section.className = 'equipaje-section';
    const done = byCat[cat].filter(e => e.done).length;
    section.innerHTML = `<div class="equipaje-section-title"><span>${label}</span><span class="equip-progress">${done}/${byCat[cat].length}</span></div>`;

    byCat[cat].forEach(e => {
      const item = document.createElement('div');
      item.className = 'equip-item' + (e.done ? ' done' : '');
      item.innerHTML = `
        <div class="equip-check">${e.done ? '<svg viewBox="0 0 10 10" fill="none" style="width:10px;height:10px"><path d="M1.5 5L4 7.5L8.5 2.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</div>
        <div class="equip-name">${e.item}</div>
        <button class="equip-del" onclick="borrarEquipaje(${e.id})">×</button>
      `;
      item.querySelector('.equip-check').addEventListener('click', async () => {
        const newDone = !e.done;
        e.done = newDone;
        await toggleEquipajeItem(e.id, newDone);
        renderEquipaje();
        updateStats();
      });
      section.appendChild(item);
    });
    container.appendChild(section);
  });
}

async function borrarEquipaje(id) {
  await deleteEquipajeItem(id);
  equipaje = equipaje.filter(e => e.id !== id);
  renderEquipaje();
  updateStats();
}

// ═══════════════════════════════════════════════
// FRASES ÚTILES
// ═══════════════════════════════════════════════
const FRASES = [
  { pais: '🇮🇹 Italiano', frases: [
    { es: 'Gracias', local: 'Grazie', pron: 'GRA-tsie' },
    { es: 'Por favor', local: 'Per favore', pron: 'per fa-VO-re' },
    { es: '¿Cuánto cuesta?', local: 'Quanto costa?', pron: 'KWAN-to KOS-ta' },
    { es: 'Una cerveza', local: 'Una birra', pron: 'oo-na BIR-ra' },
    { es: 'La cuenta', local: 'Il conto', pron: 'il KON-to' },
    { es: '¿Dónde está el baño?', local: 'Dov\'è il bagno?', pron: 'do-VE il BA-nyo' },
    { es: 'Muy bueno', local: 'Molto buono', pron: 'MOL-to BWO-no' },
    { es: 'Salud (brindis)', local: 'Salute / Cin cin', pron: 'sa-LOO-te / chin chin' },
  ]},
  { pais: '🇭🇷 Croata', frases: [
    { es: 'Gracias', local: 'Hvala', pron: 'HVA-la' },
    { es: 'Por favor', local: 'Molim', pron: 'MO-lim' },
    { es: '¿Cuánto cuesta?', local: 'Koliko košta?', pron: 'KO-li-ko KOSH-ta' },
    { es: 'Una cerveza', local: 'Jedno pivo, molim', pron: 'YED-no PI-vo MO-lim' },
    { es: 'La cuenta', local: 'Račun, molim', pron: 'RA-chun MO-lim' },
    { es: '¿Dónde está el baño?', local: 'Gdje je WC?', pron: 'GDYE ye ve-tse' },
    { es: 'Salud (brindis)', local: 'Živjeli!', pron: 'ZHIV-ye-li' },
    { es: 'Muy rico', local: 'Jako ukusno', pron: 'YA-ko oo-KUS-no' },
  ]},
  { pais: '🇸🇮 Esloveno', frases: [
    { es: 'Gracias', local: 'Hvala', pron: 'HVA-la' },
    { es: 'Por favor', local: 'Prosim', pron: 'PRO-sim' },
    { es: '¿Cuánto cuesta?', local: 'Koliko stane?', pron: 'KO-li-ko STA-ne' },
    { es: 'Una cerveza', local: 'Eno pivo, prosim', pron: 'E-no PI-vo PRO-sim' },
    { es: 'La cuenta', local: 'Račun, prosim', pron: 'RA-chun PRO-sim' },
    { es: '¿Dónde está el baño?', local: 'Kje je stranišče?', pron: 'KYE ye stra-NISH-che' },
    { es: 'Salud (brindis)', local: 'Na zdravje!', pron: 'na ZDRA-vye' },
  ]},
  { pais: '🇦🇹🇩🇪 Alemán', frases: [
    { es: 'Gracias', local: 'Danke', pron: 'DAN-ke' },
    { es: 'Por favor', local: 'Bitte', pron: 'BIT-te' },
    { es: '¿Cuánto cuesta?', local: 'Wie viel kostet das?', pron: 'vi fil KOS-tet das' },
    { es: 'Una cerveza', local: 'Ein Bier, bitte', pron: 'ain bir BIT-te' },
    { es: 'La cuenta', local: 'Die Rechnung, bitte', pron: 'di RECH-nung BIT-te' },
    { es: '¿Dónde está el baño?', local: 'Wo ist die Toilette?', pron: 'vo ist di twa-LET-te' },
    { es: 'Salud (brindis)', local: 'Prost!', pron: 'prost' },
    { es: 'Muy rico', local: 'Sehr lecker', pron: 'zer LEK-er' },
    { es: 'Disculpe', local: 'Entschuldigung', pron: 'ent-SHUL-di-gung' },
  ]},
  { pais: '🇸🇰 Eslovaco', frases: [
    { es: 'Gracias', local: 'Ďakujem', pron: 'DYA-ku-yem' },
    { es: 'Por favor', local: 'Prosím', pron: 'PRO-seem' },
    { es: '¿Cuánto cuesta?', local: 'Koľko to stojí?', pron: 'KOL-ko to STO-yi' },
    { es: 'Una cerveza', local: 'Jedno pivo, prosím', pron: 'YED-no PI-vo PRO-seem' },
    { es: 'Salud (brindis)', local: 'Na zdravie!', pron: 'na ZDRA-vye' },
  ]},
  { pais: '🇨🇿 Checo', frases: [
    { es: 'Gracias', local: 'Děkuji', pron: 'DYE-ku-yi' },
    { es: 'Por favor', local: 'Prosím', pron: 'PRO-seem' },
    { es: '¿Cuánto cuesta?', local: 'Kolik to stojí?', pron: 'KO-lik to STO-yi' },
    { es: 'Una cerveza', local: 'Jedno pivo, prosím', pron: 'YED-no PI-vo PRO-seem' },
    { es: 'La cuenta', local: 'Účet, prosím', pron: 'OO-chet PRO-seem' },
    { es: '¿Dónde está el baño?', local: 'Kde je toaleta?', pron: 'kde ye toa-LE-ta' },
    { es: 'Salud (brindis)', local: 'Na zdraví!', pron: 'na ZDRA-vi' },
    { es: 'Muy rico', local: 'Velmi chutné', pron: 'VEL-mi KHUT-ne' },
  ]},
];

function renderFrases() {
  const container = document.getElementById('frases-container');
  container.innerHTML = '';
  FRASES.forEach(p => {
    const section = document.createElement('div');
    section.className = 'frases-pais';
    const list = p.frases.map(f => `
      <div class="frase-item">
        <div class="frase-es">${f.es}</div>
        <div class="frase-local">${f.local}</div>
        <div class="frase-pronunciacion">/ ${f.pron} /</div>
      </div>
    `).join('');
    section.innerHTML = `<div class="frases-pais-header"><div class="frases-pais-name">${p.pais}</div></div><div class="frases-list">${list}</div>`;
    container.appendChild(section);
  });
}

// ═══════════════════════════════════════════════
// MAPAS
// ═══════════════════════════════════════════════
const mapLinks = {
  m1: 'https://www.google.com/maps/d/edit?mid=15r4DZZAfQPxR3n2ZxReGqjaPJRTnbEs&usp=sharing',
  m2: 'https://www.google.com/maps/d/edit?mid=1CiBUe3D_9XAxxdwNAmT6YGCO72S_tSQ&usp=sharing',
  m3: 'https://www.google.com/maps/d/edit?mid=1JbUB_M-2KeNP1e4MGp4C7wJUW3v48mI&usp=sharing',
};
function showMap(id) {
  document.querySelectorAll('.map-frame-wrap').forEach(w => w.style.display = 'none');
  document.querySelectorAll('.map-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).style.display = 'block';
  document.querySelector(`[data-map="${id}"]`).classList.add('active');
  document.getElementById('map-open-link').href = mapLinks[id];
}

// ═══════════════════════════════════════════════
// TRANSPORTE
// ═══════════════════════════════════════════════
function renderTransport() {
  const container = document.getElementById('transport-container');
  container.innerHTML = '';
  Object.entries(VIAJE.transporteRecursos).forEach(([cat, items]) => {
    const section = document.createElement('div');
    section.className = 'transport-section';
    section.innerHTML = `<div class="transport-section-title">${cat}</div>`;
    items.forEach(it => {
      const card = document.createElement('a');
      card.className = 'transport-card';
      card.href = it.url;
      card.target = '_blank';
      card.rel = 'noopener';
      card.innerHTML = `<div class="transport-card-head"><div class="transport-card-name">${it.nombre}</div><div class="transport-card-arrow">↗</div></div><div class="transport-card-desc">${it.desc}</div>`;
      section.appendChild(card);
    });
    container.appendChild(section);
  });
}

// ═══════════════════════════════════════════════
// CLIMA
// ═══════════════════════════════════════════════
function renderWeather() {
  const container = document.getElementById('weather-container');
  container.innerHTML = '';
  Object.entries(VIAJE.clima).forEach(([ciudad, w]) => {
    const card = document.createElement('div');
    card.className = 'weather-card';
    card.innerHTML = `
      <div class="weather-head"><div class="weather-city">${ciudad}</div><div class="weather-month">${w.mes}</div></div>
      <div class="weather-row">
        <div class="weather-stat"><div class="weather-stat-icon">☀️</div><div><div class="weather-stat-l">Día</div><div class="weather-stat-v">${w.t}</div></div></div>
        <div class="weather-stat"><div class="weather-stat-icon">🌙</div><div><div class="weather-stat-l">Noche</div><div class="weather-stat-v">${w.t_noche}</div></div></div>
        <div class="weather-stat"><div class="weather-stat-icon">☔</div><div><div class="weather-stat-l">Días lluvia</div><div class="weather-stat-v">${w.dias_lluvia || '?'}</div></div></div>
      </div>
      <div class="weather-desc">${w.desc}</div>
    `;
    container.appendChild(card);
  });
}

// ═══════════════════════════════════════════════
// DRIVE / EXCEL
// ═══════════════════════════════════════════════
function setDriveUrl() {
  const url = document.getElementById('drive-url').value.trim();
  if (!url) { toast('Pegá la URL del Excel'); return; }
  LS.set('drive_url', url);
  loadDriveIframe(url);
}

function loadDriveIframe(url) {
  const wrap = document.getElementById('drive-iframe-wrap');
  const iframe = document.getElementById('drive-iframe');
  const setup = document.getElementById('drive-setup-section');
  const openBtn = document.getElementById('drive-open-btn');
  iframe.src = url;
  if (openBtn) openBtn.href = url;
  wrap.style.display = 'block';
  setup.style.display = 'none';
  zoomLevel = 1;
  applyZoom();
}

// ═══════════════════════════════════════════════
// VIEW SWITCH
// ═══════════════════════════════════════════════
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');
  document.querySelector(`[data-view="${name}"]`).classList.add('active');
  window.scrollTo(0,0);
}

// ═══════════════════════════════════════════════
// EVENTS
// ═══════════════════════════════════════════════
document.querySelectorAll('.nav-tab').forEach(t => t.addEventListener('click', () => showView(t.dataset.view)));
document.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => {
  currentFilter = b.dataset.filter;
  document.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  renderDias();
}));
document.querySelectorAll('.map-tab').forEach(t => t.addEventListener('click', () => showMap(t.dataset.map)));

const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
let searchTimer;
searchInput.addEventListener('input', e => {
  searchClear.classList.toggle('show', e.target.value.length > 0);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderSearchResults(e.target.value), 200);
});
searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchClear.classList.remove('show');
  renderSearchResults('');
  searchInput.focus();
});

document.getElementById('equip-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') agregarEquipaje();
});

// Feedback al elegir archivo en reservas
document.addEventListener('change', e => {
  if (e.target && e.target.id === 'r-archivo') {
    const info = document.getElementById('r-archivo-info');
    const file = e.target.files[0];
    if (file && info) {
      const sizeMB = (file.size / 1024 / 1024).toFixed(2);
      info.textContent = `✓ ${file.name} (${sizeMB} MB)`;
      info.style.color = 'var(--accent)';
      if (file.size > 10 * 1024 * 1024) {
        info.textContent += ' — ⚠️ archivo grande, puede tardar';
      }
    }
  }
});

// ═══════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
}

// ═══════════════════════════════════════════════
// SQL SCRIPT (para Supabase)
// ═══════════════════════════════════════════════

async function exportarBackupJSON() {
  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    tachados, notas, gastos, equipaje, lugarTextos,
    lugaresCustom, lugaresBorrados, fechasCustom, reservas,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const fecha = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `europa2026_backup_${fecha}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('✓ Backup descargado');
}

async function importarBackupJSON(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch (e) {
    toast('Archivo JSON inválido');
    return;
  }
  if (!confirm('Esto sobrescribe tus datos actuales (tachados, notas, gastos, lugares, reservas, fechas) con lo que hay en el backup. ¿Continuar?')) return;

  if (data.tachados) for (const [id, done] of Object.entries(data.tachados)) await setTachado(id, done);
  if (data.notas) for (const [dia, nota] of Object.entries(data.notas)) await setNota(dia, nota);
  if (data.lugarTextos) for (const [id, texto] of Object.entries(data.lugarTextos)) await setLugarTexto(id, texto);
  if (data.lugaresBorrados) for (const id of Object.keys(data.lugaresBorrados)) await setLugarBorrado(id);
  if (data.fechasCustom) for (const [dia, f] of Object.entries(data.fechasCustom)) await setFechaCustom(dia, f.fecha, f.diaSemana);
  if (data.lugaresCustom) {
    for (const dia of Object.keys(data.lugaresCustom)) {
      for (const item of data.lugaresCustom[dia]) {
        await addLugarCustomDB(parseInt(dia, 10), item.nombre, item.tipo);
      }
    }
  }
  if (Array.isArray(data.gastos)) {
    for (const g of data.gastos) await addGasto(g);
  }
  if (Array.isArray(data.equipaje)) {
    for (const it of data.equipaje) await addEquipajeItem(it);
  }
  if (Array.isArray(data.reservas)) {
    for (const r of data.reservas) await addReserva(r);
  }

  toast('✓ Backup importado, recargando…');
  setTimeout(() => location.reload(), 1200);
}

const SQL_SETUP = `
-- Ejecutar en Supabase > SQL Editor

create table if not exists tachados (
  id text primary key,
  done boolean default false,
  updated_at timestamp default now()
);

create table if not exists notas (
  dia integer primary key,
  nota text,
  updated_at timestamp default now()
);

create table if not exists gastos (
  id bigserial primary key,
  descripcion text,
  monto numeric,
  moneda text default 'EUR',
  categoria text,
  dia integer default 0,
  pagado_por text default 'Seba',
  compartido boolean default true,
  created_at timestamp default now()
);

alter table gastos add column if not exists moneda text default 'EUR';
alter table gastos add column if not exists pagado_por text default 'Seba';
alter table gastos add column if not exists compartido boolean default true;
alter table gastos add column if not exists liquidado boolean default false;

create table if not exists equipaje (
  id bigserial primary key,
  item text,
  categoria text,
  done boolean default false
);

-- Permitir acceso público (RLS)
drop table if exists reservas cascade;
create table reservas (
  id bigserial primary key,
  tipo text,
  nombre text,
  ciudad text,
  fecha1 text,
  fecha2 text,
  origen text,
  destino text,
  medio text,
  horario text,
  precio text,
  notas text,
  fecha_orden text,
  created_at timestamp default now()
);

drop table if exists lugar_notas cascade;
create table lugar_notas (
  id text primary key,
  texto text,
  updated_at timestamp default now()
);

drop table if exists lugares_custom cascade;
create table lugares_custom (
  id bigserial primary key,
  dia int,
  nombre text,
  tipo text,
  created_at timestamp default now()
);

drop table if exists lugares_borrados cascade;
create table lugares_borrados (
  id text primary key,
  created_at timestamp default now()
);

drop table if exists fechas_custom cascade;
create table fechas_custom (
  id int primary key,
  fecha text,
  dia_semana text,
  updated_at timestamp default now()
);

alter table tachados enable row level security;
alter table lugares_custom enable row level security;
alter table lugares_borrados enable row level security;
alter table lugar_notas enable row level security;
alter table fechas_custom enable row level security;
alter table notas enable row level security;
alter table gastos enable row level security;
alter table equipaje enable row level security;
alter table reservas enable row level security;

create policy "public_all" on tachados for all using (true) with check (true);
create policy "public_all" on lugares_custom for all using (true) with check (true);
create policy "public_all" on lugares_borrados for all using (true) with check (true);
create policy "public_all" on lugar_notas for all using (true) with check (true);
create policy "public_all" on fechas_custom for all using (true) with check (true);
create policy "public_all" on notas for all using (true) with check (true);
create policy "public_all" on gastos for all using (true) with check (true);
create policy "public_all" on equipaje for all using (true) with check (true);
create policy "public_all" on reservas for all using (true) with check (true);

-- Permisos explícitos para el rol anónimo (necesarios para que sincronice)
grant select, insert, update, delete on tachados, notas, gastos, equipaje, reservas, lugar_notas, lugares_custom, lugares_borrados, fechas_custom to anon;
grant usage on sequence gastos_id_seq to anon;
grant usage on sequence equipaje_id_seq to anon;
grant usage on sequence reservas_id_seq to anon;
grant usage on sequence lugares_custom_id_seq to anon;

-- Orden de lugares por día (drag & drop)
create table if not exists lugares_orden (
  dia int primary key,
  orden jsonb default '[]'::jsonb,
  updated_at timestamp default now()
);
alter table lugares_orden enable row level security;
drop policy if exists "public_all" on lugares_orden;
create policy "public_all" on lugares_orden for all using (true) with check (true);
grant select, insert, update, delete on lugares_orden to anon;
`;

// Make SQL copy button work
document.getElementById('sql-link').addEventListener('click', e => {
  e.preventDefault();
  navigator.clipboard.writeText(SQL_SETUP).then(() => {
    document.getElementById('sql-link').textContent = '✓ SQL copiado al portapapeles';
    setTimeout(() => { document.getElementById('sql-link').textContent = '📋 Copiar script SQL de tablas'; }, 2000);
  });
});


// ═══════════════════════════════════════════════
// ZOOM EXCEL
// ═══════════════════════════════════════════════
let zoomLevel = 1;
const ZOOM_STEP = 0.2;
const ZOOM_MIN = 0.4;
const ZOOM_MAX = 3.0;

function applyZoom() {
  const inner = document.getElementById('drive-iframe-inner');
  const iframe = document.getElementById('drive-iframe');
  if (!inner) return;
  inner.style.transform = `scale(${zoomLevel})`;
  // Adjust inner div size so scroller knows the real size
  inner.style.width = (100 / zoomLevel) + '%';
  iframe.style.height = (72 / zoomLevel) + 'vh';
  inner.style.height = (72 / zoomLevel) + 'vh';
  document.getElementById('zoom-label').textContent = Math.round(zoomLevel * 100) + '%';
}

function zoomIn() {
  zoomLevel = Math.min(ZOOM_MAX, +(zoomLevel + ZOOM_STEP).toFixed(1));
  applyZoom();
}

function zoomOut() {
  zoomLevel = Math.max(ZOOM_MIN, +(zoomLevel - ZOOM_STEP).toFixed(1));
  applyZoom();
}

function resetZoom() {
  zoomLevel = 1;
  applyZoom();
}

// ═══════════════════════════════════════════════
// CONVERSOR EUR/USD
// ═══════════════════════════════════════════════
let cotizacionEUR_USD = 1.10; // default, se actualiza automático

async function actualizarCotizacion() {
  try {
    const resp = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
    const data = await resp.json();
    cotizacionEUR_USD = data.rates.USD || 1.10;
    renderBalance();
  } catch (err) {
    console.warn('No se pudo actualizar cotización EUR/USD:', err);
  }
}

function convertirMoneda(monto, desde, hacia) {
  if (desde === hacia) return monto;
  if (desde === 'EUR' && hacia === 'USD') return monto * cotizacionEUR_USD;
  if (desde === 'USD' && hacia === 'EUR') return monto / cotizacionEUR_USD;
  return monto;
}

// Actualizar cotización al cargar y cada 5 min
actualizarCotizacion();
setInterval(actualizarCotizacion, 300000);

// ═══════════════════════════════════════════════
// PRESUPUESTO
// ═══════════════════════════════════════════════
let presupuesto = { monto_estimado: 3500, moneda: 'EUR' };

async function loadPresupuesto() {
  // Siempre intentar leer LS primero (fallback para offline y para primer render antes de Supabase)
  const cached = LS.get('presupuesto');
  if (cached) {
    try {
      const parsed = typeof cached === 'string' ? JSON.parse(cached) : cached;
      if (parsed && parsed.monto_estimado) presupuesto = { ...presupuesto, ...parsed };
    } catch {}
  }
  if (usingSupabase) {
    try {
      const { data, error } = await sb.from('presupuesto').select('*').eq('id', 1).maybeSingle();
      if (error) throw error;
      if (data) presupuesto = { ...presupuesto, ...data };
    } catch (err) {
      console.warn('No pude leer presupuesto de Supabase (uso cache local):', err.message || err);
    }
  }
  renderPresupuesto();
}

function renderPresupuesto() {
  const monto = presupuesto.monto_estimado || 3500;
  const moneda = presupuesto.moneda === 'USD' ? 'USD' : 'EUR';
  const simbolo = moneda === 'USD' ? '$' : '€';

  // Sumar TODOS los gastos (compartidos + personales), convertidos a la moneda del presupuesto
  const totalGastado = (gastos || []).reduce((s, g) => {
    return s + convertirMoneda(parseFloat(g.monto) || 0, g.moneda || 'EUR', moneda);
  }, 0);

  document.getElementById('presupuesto-gastado').textContent = totalGastado.toFixed(0);
  document.getElementById('presupuesto-monto').textContent = monto.toFixed(0);
  document.getElementById('presupuesto-moneda').textContent = simbolo;

  const pct = monto > 0 ? Math.min(100, (totalGastado / monto) * 100) : 0;
  const fill = document.getElementById('presupuesto-fill');
  if (fill) {
    fill.style.width = pct.toFixed(1) + '%';
    fill.style.background = pct >= 100 ? 'var(--red)' : (pct >= 85 ? '#f59e0b' : 'var(--accent)');
  }
  const gastadoEl = document.getElementById('presupuesto-gastado');
  if (gastadoEl) gastadoEl.style.color = pct >= 100 ? 'var(--red)' : 'var(--text)';
}

async function editPresupuesto() {
  const monto = prompt(`Presupuesto estimado total (${presupuesto.moneda}):`, presupuesto.monto_estimado);
  if (monto === null || isNaN(monto) || parseFloat(monto) <= 0) return;
  presupuesto.monto_estimado = parseFloat(monto);
  // Guardar SIEMPRE en LS (funciona online y offline)
  LS.set('presupuesto', presupuesto);
  const ok = await savePresupuesto();
  // Refrescar AMBAS cards (home + Gastos + panel por persona)
  renderPresupuesto();
  updateStats();
  renderBalance();
  if (ok) toast('✓ Presupuesto actualizado');
}

async function savePresupuesto() {
  LS.set('presupuesto', presupuesto);
  if (!usingSupabase) return true;
  try {
    const payload = { id: 1, monto_estimado: presupuesto.monto_estimado, moneda: presupuesto.moneda || 'EUR', updated_at: new Date().toISOString() };
    const { error } = await sb.from('presupuesto').upsert(payload);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error guardando presupuesto:', err);
    alert('No se pudo guardar el presupuesto en Supabase:\n' + (err.message || err) + '\n\nSe guardó localmente en este dispositivo.');
    return false;
  }
}

// ═══════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════
tryAutoConnect();
