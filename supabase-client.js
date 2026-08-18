// ═══════════════════════════════════════════════
// SUPABASE + STATE
// ═══════════════════════════════════════════════
let sb = null;
let usingSupabase = false;

const LS = {
  get: k => { try { return JSON.parse(localStorage.getItem('europa2026_'+k) || 'null'); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem('europa2026_'+k, JSON.stringify(v)); } catch {} }
};

async function initSupabase() {
  const url = document.getElementById('sb-url').value.trim();
  const key = document.getElementById('sb-key').value.trim();
  if (!url || !key) { toast('Completá los dos campos'); return; }

  try {
    const { createClient } = supabase;
    sb = createClient(url, key);
    // Test connection
    const { error } = await sb.from('notas').select('dia').limit(1);
    if (error && error.code !== 'PGRST116') throw error;

    usingSupabase = true;
    LS.set('sb_url', url);
    LS.set('sb_key', key);
    document.getElementById('modal-overlay').style.display = 'none';
    document.getElementById('sync-dot').className = 'sync-dot ok';
    toast('✓ Conectado a Supabase');
    await loadAllData();
  } catch (e) {
    console.error(e);
    toast('Error de conexión. Verificá URL y key.');
    document.getElementById('sync-dot').className = 'sync-dot err';
  }
}

function skipSupabase() {
  usingSupabase = false;
  document.getElementById('modal-overlay').style.display = 'none';
  document.getElementById('sync-dot').className = 'sync-dot';
  loadAllData();
}

async function tryAutoConnect() {
  const url = LS.get('sb_url');
  const key = LS.get('sb_key');
  if (url && key) {
    document.getElementById('sb-url').value = url;
    document.getElementById('sb-key').value = key;
    // Hide modal immediately - credentials exist
    document.getElementById('modal-overlay').style.display = 'none';
    try {
      const { createClient } = supabase;
      sb = createClient(url, key);
      const { error } = await sb.from('notas').select('dia').limit(1);
      if (error && error.code !== 'PGRST116') throw error;
      usingSupabase = true;
      document.getElementById('sync-dot').className = 'sync-dot ok';
      await loadAllData();
    } catch {
      document.getElementById('sync-dot').className = 'sync-dot err';
      // Only show modal again if connection failed
      document.getElementById('modal-overlay').style.display = 'flex';
      loadAllData(); // still load with localStorage
    }
  } else {
    // No credentials saved — show modal
    document.getElementById('modal-overlay').style.display = 'flex';
    loadAllData(); // load with localStorage while waiting
  }
}
