/* SAMAE Urussanga – ETAs do Interior • dados, regras e cálculos (sem tela) */
'use strict';

/* ---------- utilidades ---------- */
const U = {
  pad: (n) => String(n).padStart(2, '0'),
  hoje() { const d = new Date(); return `${d.getFullYear()}-${U.pad(d.getMonth() + 1)}-${U.pad(d.getDate())}`; },
  agoraHM() { const d = new Date(); return `${U.pad(d.getHours())}:${U.pad(d.getMinutes())}`; },
  agoraISO() { const d = new Date(); return `${U.hoje()}T${U.pad(d.getHours())}:${U.pad(d.getMinutes())}:${U.pad(d.getSeconds())}`; },
  parseData(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); },
  fmtData(s) { if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return `${d}/${m}/${y}`; },
  fmtDM(s) { if (!s) return ''; const [, m, d] = s.slice(0, 10).split('-'); return `${d}/${m}`; },
  fmtHora(iso) { return iso ? iso.slice(11, 16) : ''; },
  addDias(s, n) { const d = U.parseData(s); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${U.pad(d.getMonth() + 1)}-${U.pad(d.getDate())}`; },
  diasEntre(a, b) { return Math.round((U.parseData(b.slice(0, 10)) - U.parseData(a.slice(0, 10))) / 86400000); },
  minutos(iso) { const d = new Date(iso); return d.getTime() / 60000; },
  semana: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  semanaLonga: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
  meses: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  diasNoMes(y, m) { return new Date(y, m, 0).getDate(); },
  ultimoDia(s) { const d = U.parseData(s); return d.getDate() === U.diasNoMes(d.getFullYear(), d.getMonth() + 1); },
  num(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === 'number') return isFinite(v) ? v : null;
    const s = String(v).trim().replace(/\s/g, '');
    if (s === '') return null;
    const t = s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s;
    const n = Number(t); return isFinite(n) ? n : NaN;
  },
  fmtNum(v, casas) {
    if (v === null || v === undefined || v === '' || isNaN(v)) return '';
    const o = casas === undefined ? { maximumFractionDigits: 3 } : { minimumFractionDigits: casas, maximumFractionDigits: casas };
    return Number(v).toLocaleString('pt-BR', o);
  },
  esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  hmMin(hm) { if (!hm) return null; const [h, m] = hm.split(':').map(Number); return h * 60 + m; },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); },
};

/* ---------- banco local (IndexedDB) ---------- */
const DB = {
  nome: 'samae_etas_interior', versao: 1, db: null,
  lojas: ['kv', 'diario', 'paradas', 'filtros', 'log'],
  memoria: false,
  async abrir() {
    if (window.MODO_DEMO) { DB.usarMemoria(); return; }
    try { await DB.abrirIDB(); } catch (e) { DB.usarMemoria(); }
  },
  // sem IndexedDB (ex.: página de demonstração): guarda só na memória
  usarMemoria() {
    DB.memoria = true; const m = {}; for (const l of DB.lojas) m[l] = new Map();
    const chave = (l, v, k) => (k !== undefined ? k : v.id);
    Object.assign(DB, {
      get: async (l, k) => m[l].get(k), todos: async (l) => [...m[l].values()], chaves: async (l) => [...m[l].keys()],
      put: async (l, v, k) => { m[l].set(chave(l, v, k), JSON.parse(JSON.stringify(v ?? null))); }, del: async (l, k) => { m[l].delete(k); }, limpar: async (l) => { m[l].clear(); },
    });
  },
  abrirIDB() {
    return new Promise((ok, erro) => {
      if (!window.indexedDB) throw new Error('sem IndexedDB');
      const t = setTimeout(() => erro(new Error('IndexedDB não respondeu')), 4000);
      const r = indexedDB.open(DB.nome, DB.versao);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        for (const s of ['diario', 'paradas', 'filtros', 'log']) if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id' });
      };
      r.onsuccess = () => { clearTimeout(t); DB.db = r.result; ok(); };
      r.onerror = () => erro(r.error);
    });
  },
  tx(loja, modo, fn) {
    return new Promise((ok, erro) => {
      const t = DB.db.transaction(loja, modo); const s = t.objectStore(loja); let res;
      const req = fn(s); if (req) req.onsuccess = () => { res = req.result; };
      t.oncomplete = () => ok(res); t.onerror = () => erro(t.error); t.onabort = () => erro(t.error);
    });
  },
  get: (loja, k) => DB.tx(loja, 'readonly', (s) => s.get(k)),
  todos: (loja) => DB.tx(loja, 'readonly', (s) => s.getAll()),
  chaves: (loja) => DB.tx(loja, 'readonly', (s) => s.getAllKeys()),
  put: (loja, v, k) => DB.tx(loja, 'readwrite', (s) => (k === undefined ? s.put(v) : s.put(v, k))),
  del: (loja, k) => DB.tx(loja, 'readwrite', (s) => s.delete(k)),
  limpar: (loja) => DB.tx(loja, 'readwrite', (s) => s.clear()),
};

/* ---------- estado em memória (espelho do banco) ---------- */
const S = {
  kv: {}, diario: {}, paradas: [], filtros: [], log: [],
  async carregar() {
    await DB.abrir();
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) { /* sem suporte */ }
    const ks = await DB.chaves('kv'); for (const k of ks) S.kv[k] = await DB.get('kv', k);
    for (const r of await DB.todos('diario')) S.diario[r.id] = r;
    S.paradas = (await DB.todos('paradas')).sort((a, b) => a.ini.localeCompare(b.ini));
    S.filtros = (await DB.todos('filtros')).sort((a, b) => (a.data + a.em).localeCompare(b.data + b.em));
    S.log = (await DB.todos('log')).sort((a, b) => a.em.localeCompare(b.em));
    S.inicializar();
  },
  async setKV(k, v) { S.kv[k] = v; await DB.put('kv', v, k); },
  inicializar() {
    if (!S.kv.equipe) {
      const onde = ['ETA 1', 'ETA 1', 'ETA 1', 'ETA 1', 'Interior', 'Interior', 'Chefia', ''];
      S.kv.equipe = CFG.equipePadrao.map((nome, i) => ({ pos: i + 1, nome: nome || '', onde: nome ? onde[i] : '', ativo: !!nome }));
      DB.put('kv', S.kv.equipe, 'equipe');
    }
    if (!S.kv.pins) { S.kv.pins = {}; DB.put('kv', S.kv.pins, 'pins'); }
    if (!S.kv.limites) { S.kv.limites = { levar: 7, vermelho: 3, alvo: 15, arred: 5 }; DB.put('kv', S.kv.limites, 'limites'); }
    if (!S.kv.estoque) { S.kv.estoque = {}; DB.put('kv', S.kv.estoque, 'estoque'); }
  },
  async salvarDiario(r) { S.diario[r.id] = r; await DB.put('diario', r); },
  async salvarParada(p) { const i = S.paradas.findIndex((x) => x.id === p.id); if (i >= 0) S.paradas[i] = p; else S.paradas.push(p); S.paradas.sort((a, b) => a.ini.localeCompare(b.ini)); await DB.put('paradas', p); },
  async salvarFiltro(f) { const i = S.filtros.findIndex((x) => x.id === f.id); if (i >= 0) S.filtros[i] = f; else S.filtros.push(f); S.filtros.sort((a, b) => (a.data + a.em).localeCompare(b.data + b.em)); await DB.put('filtros', f); },
  async apagarFiltro(id) { S.filtros = S.filtros.filter((x) => x.id !== id); await DB.del('filtros', id); },
  async registrar(tipo, nome, det) { const e = { id: U.uid(), em: U.agoraISO(), tipo, nome: nome || '', det: det || '' }; S.log.push(e); await DB.put('log', e); },
};

/* ---------- equipe, PIN e sessão ---------- */
const Equipe = {
  ativos() {
    const ordem = { Interior: 0, Chefia: 2, Laboratório: 3 };
    return S.kv.equipe.filter((e) => e.ativo && e.nome).slice().sort((a, b) => (ordem[a.onde] ?? 1) - (ordem[b.onde] ?? 1) || a.pos - b.pos);
  },
  temPin: (nome) => !!(S.kv.pins[nome] && S.kv.pins[nome].h),
};
async function hashPin(nome, pin) {
  const txt = `samae-interior|${nome}|${pin}`;
  if (window.crypto && crypto.subtle) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261; for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); } return 'f' + (h >>> 0).toString(16);
}
const Sessao = {
  HORAS: 8,
  atual() { const s = S.kv.sessao; if (!s) return null; if (new Date(s.expira) < new Date()) return null; return s; },
  async entrar(nome) {
    const ant = Sessao.atual();
    if (ant && ant.nome !== nome) await S.registrar('saida', ant.nome, `sessão encerrada automaticamente: entrou ${nome}`);
    const ini = new Date(); const exp = new Date(ini.getTime() + Sessao.HORAS * 3600000);
    const iso = (d) => `${d.getFullYear()}-${U.pad(d.getMonth() + 1)}-${U.pad(d.getDate())}T${U.pad(d.getHours())}:${U.pad(d.getMinutes())}:${U.pad(d.getSeconds())}`;
    await S.setKV('sessao', { nome, inicio: iso(ini), expira: iso(exp) });
    await S.registrar('entrada', nome, 'entrou com PIN');
  },
  async sair() { const s = Sessao.atual(); if (s) await S.registrar('saida', s.nome, 'saiu pelo botão Sair'); await S.setKV('sessao', null); },
  async verificarExpirada() {
    const s = S.kv.sessao; if (s && new Date(s.expira) < new Date()) { await S.registrar('saida', s.nome, 'sessão encerrada: passou de 8 horas'); await S.setKV('sessao', null); }
  },
};

/* ---------- ETAs ---------- */
const ETA = {
  get: (n) => CFG.etas.find((e) => e.n === Number(n)),
  col: (eta, papel) => eta.cols.filter((c) => c.papel === papel),
  idDia: (n, data) => `${n}|${data}`,
  dia: (n, data) => S.diario[ETA.idDia(n, data)] || null,
  paradaAberta: (n) => S.paradas.find((p) => p.n === Number(n) && !p.fim) || null,
  // fonte da vazão atual de cada ETA
  fonteVazao: { 2: 'calha', 3: 'calha', 6: 'calha', 10: 'calha', 4: 'F', 5: 'G', 7: 'H', 8: 'H', 9: 'G' },
  colCalha: (eta) => eta.cols.find((c) => c.papel === 'calha'),
  calhaObrigatoria: (eta) => { const c = ETA.colCalha(eta); return !!(c && c.obrig); },
  registrosDe(n) { return Object.values(S.diario).filter((r) => r.n === Number(n)).sort((a, b) => a.data.localeCompare(b.data)); },
};

/* referências de qualidade (Portaria GM/MS 888/2021; pH e flúor: faixa operacional) */
const REF = {
  pH: { min: 6.0, max: 9.5, txt: '6,0 a 9,5' },
  'Cor aparente': { max: 15, txt: 'até 15 uH' },
  Turbidez: { max: 5, txt: 'até 5,0 uT' },
  'Cloro residual livre': { min: 0.2, max: 5, txt: '0,2 a 5,0 mg/L' },
  Flúor: { max: 1.5, txt: 'até 1,5 mg/L (meta 0,7 a 1,0)' },
  Alumínio: { max: 0.2, txt: 'até 0,2 mg/L' },
  Ferro: { max: 0.3, txt: 'até 0,3 mg/L' },
  Manganês: { max: 0.1, txt: 'até 0,1 mg/L' },
};
function foraRef(label, v) {
  const r = REF[label]; if (!r || v === null || v === undefined || isNaN(v)) return false;
  return (r.min !== undefined && v < r.min) || (r.max !== undefined && v > r.max);
}

/* ---------- vazão ---------- */
const Vazao = {
  calhaLs(cm) {
    if (cm === null || cm === undefined || isNaN(cm) || cm <= 0) return null;
    const t = CFG.calhaTabela;
    if (cm < t[0][0] || cm > t[t.length - 1][0]) return 1.4 * Math.pow(cm / 100, 2.5) * 1000;
    for (let i = 0; i < t.length - 1; i++) {
      const [h1, q1] = t[i], [h2, q2] = t[i + 1];
      if (cm >= h1 && cm <= h2) return q1 + ((q2 - q1) * (cm - h1)) / (h2 - h1);
    }
    return null;
  },
  // volume do dia pela calha, ponderado pelas alterações (lâmina de cada trecho vale até a próxima mudança)
  volumeDiaCalha(r, colCalha) {
    if (!r || r.v[colCalha] === undefined || r.v[colCalha] === null) return null;
    const pts = [{ h: 0, l: r.v[colCalha] }];
    for (const a of r.alt || []) if (a.h && a.l !== null && a.l !== undefined) pts.push({ h: U.hmMin(a.h), l: a.l });
    let vol = 0;
    for (let i = 0; i < pts.length; i++) {
      const fim = i + 1 < pts.length ? pts[i + 1].h : 1440;
      vol += (Vazao.calhaLs(pts[i].l) || 0) * (fim - pts[i].h) * 60 / 1000;
    }
    return vol;
  },
  // vazão atual: calha = última lâmina lançada; macromedidor = diferença entre as duas últimas leituras
  atual(eta) {
    const fonte = ETA.fonteVazao[eta.n]; const regs = ETA.registrosDe(eta.n).reverse();
    const viaCalha = (col) => {
      for (const r of regs) {
        const alts = (r.alt || []).filter((a) => a.h && a.l);
        if (alts.length) { const a = alts[alts.length - 1]; return { ls: Vazao.calhaLs(a.l), como: `calha ${U.fmtNum(a.l)} cm (${U.fmtDM(r.data)} ${a.h})`, data: r.data }; }
        if (r.v[col] !== undefined && r.v[col] !== null) return { ls: Vazao.calhaLs(r.v[col]), como: `calha ${U.fmtNum(r.v[col])} cm (${U.fmtDM(r.data)})`, data: r.data };
      }
      return null;
    };
    if (fonte === 'calha') { const c = ETA.colCalha(eta); return c ? viaCalha(c.col) : null; }
    const leit = regs.filter((r) => typeof r.v[fonte] === 'number' && r.v.D).slice(0, 2);
    if (leit.length === 2) {
      const t2 = new Date(`${leit[0].data}T${leit[0].v.D}`), t1 = new Date(`${leit[1].data}T${leit[1].v.D}`);
      const h = (t2 - t1) / 3600000, m3 = leit[0].v[fonte] - leit[1].v[fonte];
      if (h > 0 && m3 >= 0) return { ls: (m3 * 1000) / (h * 3600), como: `macromedidor (${U.fmtDM(leit[1].data)} a ${U.fmtDM(leit[0].data)})`, data: leit[0].data };
    }
    if (eta.n === 4) { const c = ETA.colCalha(eta); const v = c && viaCalha(c.col); if (v) return v; }
    return null;
  },
};

/* ---------- estoque de produtos na ETA ---------- */
/* recebido entra em kg (bombonas); usado em L (balde). Na ficha o recebido vai em L = kg ÷ densidade (mesma densidade do INTERIOR CONFIG do controle) */
const Prod = {
  dens(eta, p) { const o = S.kv.dens && S.kv.dens[eta.n]; return (o && o[p.nome]) || p.dens || null; },
  daCol(eta, col) { return eta.produtos.find((p) => p.rec === col) || null; },
  kgParaL(eta, p, kg) { const d = Prod.dens(eta, p); return d ? Math.round((kg / d) * 1000) / 1000 : kg; },
  kgDe(eta, p, r) { if (r.kg && r.kg[p.rec] !== undefined) return r.kg[p.rec]; const L = r.v[p.rec]; if (L === undefined || L === null) return null; const d = Prod.dens(eta, p); return d ? Math.round(L * d * 1000) / 1000 : L; },
};
const Estoque = {
  de(eta, prod, ate) {
    const ini = (S.kv.estoque[eta.n] || {}); const dens = Prod.dens(eta, prod); let qtd0 = ini.qtd ? ini.qtd[prod.nome] : undefined;
    if (typeof qtd0 === 'number' && dens) qtd0 = qtd0 / dens;   // estoque inicial informado em kg
    const d0 = ini.data || '0000-00-00'; ate = ate || U.hoje();
    let rec = 0, uso = 0, uso30 = 0; const lim30 = U.addDias(ate, -29);
    for (const r of ETA.registrosDe(eta.n)) {
      if (r.data > ate) continue;
      const a = Number(r.v[prod.rec]) || 0, b = Number(r.v[prod.uso]) || 0;
      if (r.data >= d0) { rec += a; uso += b; }
      if (r.data >= lim30) uso30 += b;
    }
    const consumo = uso30 / 30;
    if (qtd0 === undefined || qtd0 === null || qtd0 === '') return { semInicial: true, consumo };
    const est = qtd0 + rec - uso; const dias = consumo > 0 ? est / consumo : null;
    const L = S.kv.limites; let levar = 0;
    if (dias !== null && dias <= L.levar) levar = Math.max(0, Math.ceil(((L.alvo * consumo - est) * (dens || 1)) / L.arred) * L.arred);   // levar em kg (bombonas)
    return { est, consumo, dias, levar, alerta: dias !== null && dias <= L.levar, vermelho: dias !== null && dias <= L.vermelho };
  },
};

/* ---------- filtros ---------- */
const Filtros = {
  ultimo(n, unidade) { const l = S.filtros.filter((f) => f.n === Number(n) && f.unidade === unidade); return l[l.length - 1] || null; },
  situacao(n, unidade) {
    const f = Filtros.ultimo(n, unidade); const hoje = U.hoje();
    if (!f) return { txt: 'sem registro', tom: 'neutro' };
    const d = U.diasEntre(f.data, hoje);
    if (['Retirado p/ secagem', 'Raspagem (limpeza)'].includes(f.servico)) return { txt: `${f.servico === 'Raspagem (limpeza)' ? 'em raspagem' : 'em secagem'} desde ${U.fmtDM(f.data)} (há ${d} d)`, tom: 'atencao' };
    return { txt: `operando há ${d} d (${f.servico.toLowerCase()} em ${U.fmtDM(f.data)})`, tom: 'ok' };
  },
  ultimaRetroCoxia() {
    const regs = ETA.registrosDe(9).reverse(); const r = regs.find((x) => typeof x.v.H === 'number');
    return r ? { data: r.data, hora: r.v.D || '', min: r.v.H, por: r.por } : null;
  },
};

/* ---------- situação do dia de cada ETA ---------- */
function situacaoDia(eta, data) {
  const p = ETA.paradaAberta(eta.n);
  if (p) return { cod: 'parada', txt: `PARADA desde ${U.fmtDM(p.ini)} ${U.fmtHora(p.ini)}` };
  const r = ETA.dia(eta.n, data);
  if (!r || !r.v.D) return { cod: 'pendente', txt: 'Pendente' };
  const c = ETA.colCalha(eta);
  if (c && c.obrig && (r.v[c.col] === undefined || r.v[c.col] === null)) return { cod: 'calha', txt: 'Falta a calha' };
  const al = alertasRegistro(eta, r);
  if (al.length) return { cod: 'alerta', txt: al.length === 1 ? '1 alerta' : `${al.length} alertas`, al };
  return { cod: 'ok', txt: '✓ Lançada' };
}
function alertasRegistro(eta, r) {
  const al = [];
  for (const c of eta.cols) if (c.papel === 'analise' && foraRef(c.label, r.v[c.col])) al.push(`${c.label} ${U.fmtNum(r.v[c.col])} ${c.un || ''}`.trim());
  return al;
}
