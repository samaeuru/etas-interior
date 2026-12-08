/* SAMAE Urussanga – ETAs do Interior • telas */
'use strict';

const VERSAO = '1.4.1';
const App = { sujo: false, adminAte: 0, salvarAtual: null, pin: '', pin1: '', etapaPin: 1 };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const E = U.esc;
const ir = (h) => { App.sujo = false; if (location.hash === h) render(); else location.hash = h; };

/* ---------- componentes ---------- */
function dataLonga(d = new Date()) { return `${U.semana[d.getDay()]}, ${U.pad(d.getDate())}/${U.pad(d.getMonth() + 1)}/${d.getFullYear()}`; }
function cabecalho(sub) {
  return `<header class="cab"><span class="selo"><img src="img/logo.png" alt="SAMAE Urussanga"></span>
  <div><div class="tit">ETAs do Interior</div><div class="sub">${sub || dataLonga()}</div></div></header>`;
}
function cab2(tit, sub) {
  const s = Sessao.atual();
  return `<header class="cab2"><div><div class="tit">${E(tit)}</div>${sub ? `<div class="sub">${E(sub)}</div>` : ''}</div>
  <div class="dir">${s ? E(s.nome) + '<br>' : ''}${U.agoraHM()}</div></header>`;
}
function rodape(voltar, botoes = '') {
  return `<footer class="rod"><button class="bt leve" data-acao="voltar" data-para="${voltar}">Voltar</button>${botoes}</footer>`;
}
function toast(txt, ms = 2600) { const t = $('#toast'); t.textContent = txt; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => (t.style.display = 'none'), ms); }
function perguntar(txt, botoes) {
  return new Promise((ok) => {
    const m = $('#modal');
    m.innerHTML = `<div class="fundo"><div class="caixa"><div class="txt">${E(txt)}</div><div class="bts">${botoes.map((b, i) => `<button class="bt ${b.cls || ''}" data-i="${i}">${E(b.t)}</button>`).join('')}</div></div></div>`;
    $$('button', m).forEach((b) => (b.onclick = () => { m.innerHTML = ''; ok(botoes[Number(b.dataset.i)].v); }));
  });
}
const avisar = (txt) => perguntar(txt, [{ t: 'OK', v: true, cls: 'pri' }]);
function inNum(col, val, extra = '') {
  return `<input class="in${extra}" data-campo="${col}" inputmode="decimal" autocomplete="off" value="${val === undefined || val === null ? '' : E(U.fmtNum(val))}">`;
}
function campo(c, val, opts = {}) {
  const ob = c.obrig ? ' <span style="color:var(--vermelho)">*</span>' : '';
  const fora = c.papel === 'analise' && foraRef(c.label, val);
  const ref = c.papel === 'analise' && REF[c.label] ? `<span class="ref">${REF[c.label].txt}</span>` : '';
  const lemb = opts.lembrete ? `<span class="lemb">${E(opts.lembrete)}</span>` : '';
  if (c.tipo === 'hora') return `<label class="campo"><span>${E(c.label)}${ob}</span><input type="time" class="in${c.obrig ? ' ob' : ''}" data-campo="${c.col}" value="${E(val || '')}"${opts.dis ? ' disabled' : ''}></label>`;
  return `<label class="campo"><span>${E(c.label)}${ob}</span>${inNum(c.col, val, (c.obrig ? ' ob' : '') + (fora ? ' fora' : '')).replace('<input', opts.dis ? '<input disabled' : '<input')}<span class="un">${E(c.un || '')}</span>${ref}${lemb}</label>`;
}
function campoKg(p, kg, label = 'Recebido na ETA') {
  return `<label class="campo"><span>${E(label)}</span><input class="in" data-kg="${p.rec}" inputmode="decimal" autocomplete="off" value="${kg === null || kg === undefined ? '' : E(U.fmtNum(kg))}"><span class="un">kg</span></label>`;
}
function lerKg(eta, p) {
  const el = $(`[data-kg="${p.rec}"]`); if (!el) return { kg: undefined };
  const v = U.num(el.value); if (v === null) return { kg: null };
  if (isNaN(v) || v < 0 || v > 99999) { el.classList.add('erro'); return { erro: `${p.nome} recebido: valor inválido (0 a 99.999 kg)` }; }
  return { kg: v };
}
function lerNum(el, c) {
  const v = U.num(el.value);
  if (v === null) return { v: null };
  if (isNaN(v)) return { erro: `${c.label}: número inválido` };
  if (c.min !== undefined && (v < c.min || v > c.max)) return { erro: `${c.label}: ${U.fmtNum(v)} fora do limite da ficha (${U.fmtNum(c.min)} a ${U.fmtNum(c.max)})` };
  return { v };
}

/* ---------- roteamento ---------- */
const ROTAS = {};
function rota() { const p = (location.hash || '#/').slice(2).split('/').map(decodeURIComponent); return { nome: p[0] || '', args: p.slice(1) }; }
const LIVRES = ['', 'login', 'pin', 'esqueci', 'admin'];
async function render() {
  await Sessao.verificarExpirada();
  const r = rota();
  if (r.nome === 'admin' && r.args.length && Date.now() > App.adminAte) { location.hash = '#/admin'; return; }
  if (!LIVRES.includes(r.nome) && !Sessao.atual()) { location.hash = '#/login'; return; }
  const t = ROTAS[r.nome] || ROTAS.inicio;
  App.sujo = false; App.salvarAtual = null;
  const app = $('#app');
  app.innerHTML = await t.html(...r.args);
  window.scrollTo(0, 0);
  if (t.depois) t.depois(...r.args);
}
ROTAS[''] = { html: () => (Sessao.atual() ? ROTAS.inicio.html() : ROTAS.login.html()), depois: () => {} };

/* ---------- 0 · entrada ---------- */
ROTAS.login = {
  html() {
    const s = Sessao.atual();
    const nomes = Equipe.ativos();
    return `${cabecalho()}
    <main>
      ${DB.memoria ? '<div class="aviso amb">Modo demonstração: este navegador não guarda os dados – ao fechar a página, tudo é apagado.</div>' : ''}
      ${s ? `<div class="sessao"><div style="flex:1"><div class="nm">${E(s.nome)}</div><div class="dt">Conectado até ${U.fmtHora(s.expira)}</div></div><a class="bt pri" href="#/inicio">Continuar</a></div>` : ''}
      <div class="card"><h2>Quem está lançando?</h2>
        <div class="lista">${nomes.map((e) => `<a class="item" href="#/pin/${encodeURIComponent(e.nome)}"><span class="nome">${E(e.nome)}</span>${Equipe.temPin(e.nome) ? '' : '<span class="tag amb">1º acesso – criar PIN</span>'}<span style="font-size:26px;color:var(--azul)">›</span></a>`).join('')}</div>
        <a href="#/esqueci" style="font-size:17px;font-weight:700;padding:6px 0">Esqueci o PIN – criar um novo agora</a>
      </div>
    </main>
    <div style="display:flex;justify-content:center;padding:6px"><a class="bt leve peq" href="#/admin">🔒 Administração</a></div>
    <div class="cred">© 2026 SAMAE Urussanga • Desenvolvido por Bruno Zanoni Coelho<br>Versão ${VERSAO} • ficha ${CFG.versaoFicha}</div>`;
  },
};

/* teclado de PIN (entrar, criar, refazer) */
function telaPin(titulo, sub, msg) {
  return `${cab2(titulo, sub)}<main><div class="card" style="align-items:center;text-align:center">
    <div style="font-size:19px;font-weight:700">${E(msg)}</div>
    <div class="pinbox">${[0, 1, 2, 3].map((i) => `<span class="${App.pin.length > i ? 'ch' : ''}"></span>`).join('')}</div>
    <div id="pinmsg" class="peq" style="min-height:22px;font-weight:700"></div>
    <div class="teclado">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-acao="tecla" data-t="${n}">${n}</button>`).join('')}<button data-acao="tecla" data-t="x" style="font-size:20px">Apagar</button><button data-acao="tecla" data-t="0">0</button><span></span></div>
  </div></main>${rodape('#/login')}`;
}
function atualizarPinbox() { $$('.pinbox span').forEach((s, i) => s.classList.toggle('ch', App.pin.length > i)); }
ROTAS.pin = {
  html(nome) {
    App.pin = ''; App.pin1 = ''; App.etapaPin = 1; App.pinNome = nome; App.pinModo = Equipe.temPin(nome) ? 'entrar' : 'criar';
    return telaPin(nome, App.pinModo === 'entrar' ? 'Digite o seu PIN' : 'Primeiro acesso', App.pinModo === 'entrar' ? 'Digite o PIN (4 números)' : 'Crie o seu PIN de 4 números');
  },
};
ROTAS.esqueci = {
  html(nome) {
    if (!nome) {
      return `${cab2('Esqueci o PIN', 'Criar um novo PIN agora')}<main><div class="card"><h2>Escolha o seu nome</h2><div class="lista">${Equipe.ativos().map((e) => `<a class="item" href="#/esqueci/${encodeURIComponent(e.nome)}"><span class="nome">${E(e.nome)}</span><span style="font-size:26px;color:var(--azul)">›</span></a>`).join('')}</div></div></main>${rodape('#/login')}`;
    }
    App.pin = ''; App.pin1 = ''; App.etapaPin = 1; App.pinNome = nome; App.pinModo = 'refazer';
    return telaPin(nome, 'Novo PIN', 'Digite o novo PIN de 4 números');
  },
};
async function teclaPin(t) {
  if (t === 'x') { App.pin = App.pin.slice(0, -1); atualizarPinbox(); return; }
  if (App.pin.length >= 4) return;
  App.pin += t; atualizarPinbox();
  if (App.pin.length < 4) return;
  const nome = App.pinNome; const msg = $('#pinmsg');
  if (App.pinModo === 'entrar') {
    const h = await hashPin(nome, App.pin);
    if (h === S.kv.pins[nome].h) { await Sessao.entrar(nome); App.pin = ''; ir('#/inicio'); return; }
    await S.registrar('pin_errado', nome, 'PIN não conferiu');
    msg.textContent = 'PIN não confere. Tente de novo ou use "Esqueci o PIN".'; msg.style.color = 'var(--vermelho)';
    setTimeout(() => { App.pin = ''; atualizarPinbox(); }, 350); return;
  }
  if (App.etapaPin === 1) { App.pin1 = App.pin; App.pin = ''; App.etapaPin = 2; setTimeout(atualizarPinbox, 200); $('.card div').textContent = 'Digite o mesmo PIN de novo para confirmar'; msg.textContent = ''; return; }
  if (App.pin !== App.pin1) { msg.textContent = 'Os dois PINs não são iguais. Comece de novo.'; msg.style.color = 'var(--vermelho)'; App.pin = ''; App.pin1 = ''; App.etapaPin = 1; setTimeout(atualizarPinbox, 300); $('.card div').textContent = App.pinModo === 'criar' ? 'Crie o seu PIN de 4 números' : 'Digite o novo PIN de 4 números'; return; }
  const h = await hashPin(nome, App.pin); const ant = S.kv.pins[nome];
  S.kv.pins[nome] = { h, criado: ant && ant.criado ? ant.criado : U.agoraISO(), refeito: App.pinModo === 'refazer' ? U.agoraISO() : null };
  await S.setKV('pins', S.kv.pins);
  await S.registrar(App.pinModo === 'refazer' ? 'pin_refeito' : 'pin_criado', nome, App.pinModo === 'refazer' ? 'PIN refeito pelo servidor' : 'PIN criado no primeiro acesso');
  await Sessao.entrar(nome); App.pin = ''; toast('PIN gravado.'); ir('#/inicio');
}

/* ---------- 1 · início ---------- */
ROTAS.inicio = {
  html() {
    const s = Sessao.atual(); const hoje = U.hoje(); const d = new Date();
    const sit = CFG.etas.map((e) => ({ e, s: situacaoDia(e, hoje) }));
    const lancadas = sit.filter((x) => ['ok', 'alerta', 'calha'].includes(x.s.cod)).length;
    const paradas = sit.filter((x) => x.s.cod === 'parada').length;
    const semCalha = sit.filter((x) => x.s.cod === 'pendente' && ETA.calhaObrigatoria(x.e) || x.s.cod === 'calha').map((x) => x.e.nome);
    const avisos = [];
    const ult = [...Object.values(S.diario).map((r) => r.em), ...S.log.map((l) => l.em)].sort().pop();
    if (ult && ult.slice(0, 10) > U.addDias(hoje, 1)) avisos.push(`<div class="aviso verm">⚠ A data do tablet (${U.fmtData(hoje)}) está antes do último lançamento (${U.fmtData(ult)}). Confira a data e a hora do tablet.</div>`);
    if (semCalha.length) avisos.push(`<div class="aviso verm">Calha de hoje não lançada: ${E(semCalha.join(', '))} (obrigatória todo dia).</div>`);
    const dia1 = d.getDate() === 1, ultimo = U.ultimoDia(hoje);
    if (dia1 || ultimo) {
      const l = CFG.etas.flatMap((e) => e.cols.filter((c) => c.lembrete === '1º e último dia do mês').map((c) => `${e.nome} (${c.label.toLowerCase()})`));
      avisos.push(`<div class="aviso amb">${dia1 ? '1º dia' : 'Último dia'} do mês: ler na visita – ${E(l.join('; '))}.</div>`);
    }
    if (ultimo) avisos.push('<div class="aviso amb">Último dia do mês: Belvedere – horímetros (leitura mensal).</div>');
    const cb = S.kv.ultimaCopia; const diasCb = cb ? U.diasEntre(cb, hoje) : null;
    if (diasCb === null || diasCb >= 7) avisos.push(`<div class="aviso amb">Cópia de segurança: ${cb ? `a última foi há ${diasCb} dias` : 'ainda não foi feita'}. Faça uma cópia hoje.</div>`);
    const pan = Panorama.resumo();
    const tag = (st) => ({ ok: 'ok', alerta: 'verm', calha: 'verm', pendente: 'pend', parada: 'parada' }[st.cod]);
    return `${cabecalho(`${U.semanaLonga[d.getDay()]}, ${U.fmtData(hoje)}`)}
    <main>
      <div class="sessao"><div style="flex:1"><div class="nm">${E(s.nome)}</div><div class="dt">Conectado com PIN • até ${U.fmtHora(s.expira)}, se ninguém mais entrar</div></div>
        <a class="bt leve peq" href="#/login">Trocar servidor</a><button class="bt leve peq" data-acao="sair">Sair</button></div>
      <div class="grade2">
        <a class="item" href="#/panorama" style="border-color:var(--azul)"><span style="font-size:28px">📊</span><span style="flex:1"><span class="nome" style="display:block;font-size:19px">Panorama das ETAs</span><span class="peq">${pan.operando} operando • ${pan.paradas} parada(s) • ${pan.levar} p/ levar</span></span></a>
        <a class="item" href="#/calha" style="border-color:var(--azul)"><span style="font-size:28px">📋</span><span style="flex:1"><span class="nome" style="display:block;font-size:19px">Tabela da calha</span><span class="peq">lâmina (cm) → vazão</span></span></a>
      </div>
      ${avisos.join('')}
      <div class="card"><h2>Escolha a ETA do lançamento</h2><div class="peq">Hoje: ${lancadas} de 9 lançadas${paradas ? ` • ${paradas} parada(s)` : ''}</div>
        <div class="lista">${sit.map(({ e, s: st }) => `<a class="item${st.cod === 'parada' ? ' parada' : ''}" href="#/${st.cod === 'parada' ? 'bloq' : 'eta'}/${e.n}"><span class="num">ETA ${e.n}</span><span class="nome">${E(e.nome)}</span><span class="tag ${tag(st)}">${E(st.txt)}</span></a>`).join('')}</div>
      </div>
      <div class="grade2"><a class="bt" href="#/copia">Cópia de segurança</a><a class="bt pri" href="#/exportar">Fim do mês – exportar</a></div>
    </main>
    <div class="cred">© 2026 SAMAE Urussanga • Desenvolvido por Bruno Zanoni Coelho</div>`;
  },
};

/* ---------- 2 · lançamento do dia ---------- */
ROTAS.eta = {
  html(n, data) {
    const eta = ETA.get(n); if (!eta) return ROTAS.inicio.html();
    if (ETA.paradaAberta(n)) { setTimeout(() => ir(`#/bloq/${n}`)); return ''; }
    const hoje = U.hoje(); data = data && data <= hoje ? data : hoje;
    const r = ETA.dia(n, data) || { v: {}, alt: [] };
    const ehUlt = U.ultimoDia(data), eh1 = data.endsWith('-01');
    const g = (papeis) => eta.cols.filter((c) => papeis.includes(c.papel));
    const lemb = (c) => (c.lembrete === '1º e último dia do mês' && (eh1 || ehUlt) ? 'Hoje: ler (1º/último dia do mês)' : c.lembrete === 'leitura mensal' && ehUlt ? 'Hoje: leitura mensal' : c.lembrete && !c.label.includes('1º e último') ? c.lembrete : '');
    const linha = (papeis) => { const cs = g(papeis); return cs.length ? `<div class="${cs.length > 2 ? 'grade' : 'grade2'}">${cs.map((c) => campo(c, r.v[c.col], { lembrete: lemb(c) })).join('')}</div>` : ''; };
    const lHora = linha(['hora']), lCalha = linha(['calha']), lMacro = linha(['macro']), lHor = linha(['horimetro']), lDos = linha(['dosador']);
    const calha = ETA.colCalha(eta);
    const alt = eta.alteracoes ? `<div class="card"><h2>Alterações de vazão no dia</h2><div class="peq">Só se a vazão foi mudada depois da leitura da visita (até 3).</div>
      <div id="alts" class="lista">${[0, 1, 2].map((i) => { const a = (r.alt || [])[i] || {}; return `<div class="grade2" data-alt="${i}" ${i > 0 && !a.h && !((r.alt || [])[i - 1] || {}).h ? 'hidden' : ''}><label class="campo">${i + 2}ª leitura – hora da mudança<input type="time" class="in" data-alth="${i}" value="${E(a.h || '')}"></label><label class="campo">${i + 2}ª leitura – lâmina d'água<input class="in" data-altl="${i}" inputmode="decimal" value="${a.l === undefined || a.l === null ? '' : E(U.fmtNum(a.l))}"><span class="un">cm</span></label></div>`; }).join('')}</div>
      <button class="bt leve peq" data-acao="maisalt">+ Alteração de vazão</button></div>` : '';
    const retro = eta.pressurizado ? (() => { const u = Filtros.ultimaRetroCoxia(); const c = eta.cols.find((x) => x.papel === 'retro');
      return `<div class="card retro"><h2>Filtro pressurizado – retrolavagem manual <span class="ob">* obrigatória a cada visita</span></h2>
      <div class="grade2" style="align-items:end">${campo(c, r.v[c.col])}<div class="ult">${u ? `Última: ${U.fmtDM(u.data)} às ${E(u.hora)} • ${U.fmtNum(u.min)} min${u.por ? ' • ' + E(u.por) : ''}` : 'Nenhuma retrolavagem lançada ainda.'}</div></div></div>`; })() : '';
    const analises = g(['analise']).map((c) => campo(c, r.v[c.col])).join('');
    const prods = eta.produtos.map((p) => { const cr = eta.cols.find((c) => c.col === p.rec), cu = eta.cols.find((c) => c.col === p.uso);
      const rec = Prod.dens(eta, p) ? campoKg(p, Prod.kgDe(eta, p, r)) : campo({ ...cr, label: 'Recebido na ETA' }, r.v[p.rec]);
      return `<div><div style="font-weight:800;margin-bottom:6px">${E(p.nome)}</div><div class="grade2">${rec}${campo({ ...cu, label: 'Usado no dia' }, r.v[p.uso])}</div></div>`; }).join('');
    const obs = eta.cols.find((c) => c.papel === 'obs');
    const reg = r.em ? `<div class="peq">Lançado por ${E(r.servidor || r.por)} em ${U.fmtData(r.criadoEm || r.em)} às ${U.fmtHora(r.criadoEm || r.em)}${r.hist && r.hist.length ? ` • ${r.hist.length} correção(ões), a última por ${E(r.por)} em ${U.fmtData(r.em)} ${U.fmtHora(r.em)}` : ''}</div>` : '';
    const dd = U.parseData(data);
    return `${cab2(`${eta.nomeFicha}`, eta.descricao)}
    <main data-form="eta">
      <div class="nav"><a class="bt leve peq" href="#/eta/${n}/${U.addDias(data, -1)}">◄</a><div class="dia">${U.semanaLonga[dd.getDay()]}, ${U.fmtData(data)}${data === hoje ? '<small>hoje</small>' : '<small>dia anterior – correção</small>'}</div>${data < hoje ? `<a class="bt leve peq" href="#/eta/${n}/${U.addDias(data, 1)}">►</a>` : '<span style="width:58px"></span>'}</div>
      <div class="grade2">${eta.unidades.length ? `<a class="bt leve" href="#/filtro/${n}">Limpeza / serviço nos filtros</a>` : '<span></span>'}<a class="bt leve" href="#/parada/${n}" style="color:var(--vermelho);border-color:#F3B8B3">Registrar parada da ETA</a></div>
      ${reg}
      <div class="card"><h2>Visita${calha ? ', vazão' : ''}${eta.cols.some((c) => c.papel === 'dosador') ? ' e dosadores' : ''}</h2>${lHora}${lCalha}${calha ? '<div class="vazbox" id="vazbox"></div>' : ''}${lMacro}${lHor}${lDos}</div>
      ${retro}${alt}
      <div class="card"><h2>Análises – água tratada</h2><div class="grade4">${analises}</div></div>
      <div class="card"><h2>Produtos químicos</h2>${prods}</div>
      <div class="card"><h2>Observações</h2><textarea class="in" data-campo="${obs.col}">${E(r.v[obs.col] || '')}</textarea></div>
    </main>
    ${rodape('#/inicio', '<button class="bt pri" data-acao="salvar">Salvar lançamento</button>')}`;
  },
  depois(n, data) {
    const eta = ETA.get(n); if (!eta) return;
    data = data && data <= U.hoje() ? data : U.hoje();
    App.salvarAtual = () => salvarDia(eta, data);
    const calha = ETA.colCalha(eta);
    const upd = () => {
      const box = $('#vazbox'); if (!box || !calha) return;
      const l = U.num($(`[data-campo="${calha.col}"]`).value);
      if (l === null || isNaN(l)) { box.textContent = calha.obrig ? 'Lance a lâmina d’água da calha (obrigatória todo dia).' : 'Calha opcional nesta ETA (volume pelo macromedidor).'; return; }
      const alt = $$('[data-alth]').map((x, i) => ({ h: x.value, l: U.num($(`[data-altl="${i}"]`).value) })).filter((a) => a.h && a.l);
      const vol = Vazao.volumeDiaCalha({ v: { [calha.col]: l }, alt }, calha.col);
      box.textContent = `Vazão pela calha: ${U.fmtNum(Vazao.calhaLs(l), 2)} L/s` + (alt.length ? ` • volume do dia ponderado pelas alterações: ${U.fmtNum(vol, 1)} m³` : ` • ${U.fmtNum(Vazao.calhaLs(l) * 86.4, 1)} m³/dia`);
    };
    $('main').addEventListener('input', (ev) => {
      upd();
      const el = ev.target; el.classList.remove('erro'); const c = eta.cols.find((x) => x.col === el.dataset.campo);
      if (c && c.papel === 'analise') el.classList.toggle('fora', foraRef(c.label, U.num(el.value)));
    });
    upd();
  },
};
async function salvarDia(eta, data) {
  const erros = []; const v = {}; const s = Sessao.atual();
  $$('[data-campo]').forEach((el) => el.classList.remove('erro'));
  for (const c of eta.cols) {
    if (c.papel === 'servidor') continue;
    if (c.papel === 'rec' && Prod.dens(eta, Prod.daCol(eta, c.col))) continue;
    const el = $(`[data-campo="${c.col}"]`); if (!el) continue;
    if (c.tipo === 'hora') { if (el.value) v[c.col] = el.value.slice(0, 5); }
    else if (c.papel === 'obs') { if (el.value.trim()) v[c.col] = el.value.trim(); }
    else { const x = lerNum(el, c); if (x.erro) { erros.push(x.erro); el.classList.add('erro'); } else if (x.v !== null) v[c.col] = x.v; }
  }
  const kg = {};
  for (const p of eta.produtos) { if (!Prod.dens(eta, p)) continue; const x = lerKg(eta, p); if (x.erro) erros.push(x.erro); else if (typeof x.kg === 'number') { kg[p.rec] = x.kg; v[p.rec] = Prod.kgParaL(eta, p, x.kg); } }
  for (const c of eta.cols) if (c.obrig && (v[c.col] === undefined)) { erros.push(`${c.label}: obrigatório`); const el = $(`[data-campo="${c.col}"]`); if (el) el.classList.add('erro'); }
  const alt = [];
  if (eta.alteracoes) {
    for (let i = 0; i < 3; i++) {
      const h = $(`[data-alth="${i}"]`).value, l = U.num($(`[data-altl="${i}"]`).value);
      if (!h && (l === null)) continue;
      if (!h || l === null || isNaN(l)) { erros.push(`${i + 2}ª leitura da calha: preencha a hora e a lâmina`); continue; }
      if (l < 0 || l > 100) { erros.push(`${i + 2}ª leitura: lâmina fora do limite (0 a 100 cm)`); continue; }
      if (v.D && U.hmMin(h) <= U.hmMin(v.D)) { erros.push(`${i + 2}ª leitura: a hora da mudança deve ser depois da hora da visita (${v.D})`); continue; }
      if (alt.length && U.hmMin(h) <= U.hmMin(alt[alt.length - 1].h)) { erros.push(`${i + 2}ª leitura: a hora deve ser depois da leitura anterior`); continue; }
      alt.push({ h: h.slice(0, 5), l });
    }
  }
  if (data === U.hoje() && v.D && U.hmMin(v.D) > U.hmMin(U.agoraHM()) + 5) erros.push('Hora da visita: ainda não chegou essa hora');
  if (erros.length) { await avisar('Confira antes de salvar:\n• ' + erros.join('\n• ')); return false; }
  const id = ETA.idDia(eta.n, data); const ant = S.diario[id];
  const rec = { id, n: eta.n, data, v, kg, alt, servidor: (ant && ant.servidor) || s.nome, por: s.nome, em: U.agoraISO(), criadoPor: ant ? ant.criadoPor : s.nome, criadoEm: ant ? ant.criadoEm : U.agoraISO(), hist: ant ? ant.hist || [] : [] };
  if (ant && ant.v.D === undefined && v.D !== undefined) rec.servidor = s.nome;
  if (ant) {
    const mud = [];
    const todas = new Set([...Object.keys(ant.v), ...Object.keys(v)]);
    for (const p of eta.produtos) if (Prod.dens(eta, p)) { const k0 = Prod.kgDe(eta, p, ant), k1 = kg[p.rec] ?? null; if (String(k0 ?? '') !== String(k1 ?? '')) mud.push(`${p.nome} recebido: ${k0 === null ? '—' : U.fmtNum(k0) + ' kg'} → ${k1 === null ? '—' : U.fmtNum(k1) + ' kg'}`); }
    for (const k of todas) if (!(Prod.daCol(eta, k) && Prod.dens(eta, Prod.daCol(eta, k))) && String(ant.v[k] ?? '') !== String(v[k] ?? '')) { const c = eta.cols.find((x) => x.col === k); const f = (x) => (x === undefined || x === null ? '—' : typeof x === 'number' ? U.fmtNum(x) : x); mud.push(`${c ? c.label : k}: ${f(ant.v[k])} → ${f(v[k])}`); }
    if (JSON.stringify(ant.alt || []) !== JSON.stringify(alt)) mud.push('alterações de vazão');
    if (!mud.length) { toast('Nada mudou.'); ir('#/inicio'); return true; }
    rec.hist = [...rec.hist, { em: rec.em, por: s.nome, mud }];
    await S.registrar(ant.v.D === undefined ? 'lancamento' : 'correcao', s.nome, `${eta.nomeFicha} ${U.fmtData(data)}: ${mud.join('; ')}`);
  } else await S.registrar('lancamento', s.nome, `${eta.nomeFicha} ${U.fmtData(data)}`);
  await S.salvarDiario(rec);
  toast('Lançamento salvo.'); ir('#/inicio'); return true;
}

/* ---------- 3 · serviço nos filtros ---------- */
ROTAS.filtro = {
  html(n) {
    const eta = ETA.get(n); App.unid = eta.unidades[0];
    const ult = S.filtros.filter((f) => f.n === eta.n).slice(-8).reverse();
    const hoje = U.hoje();
    return `${cab2('Limpeza / serviço nos filtros', eta.nomeFicha)}
    <main data-form="filtro">
      <div class="card"><h2>Filtro</h2><div class="chips" id="unids">${eta.unidades.map((u, i) => `<button class="chip${i === 0 ? ' sel' : ''}" data-acao="unid" data-u="${E(u)}" style="font-size:18px;padding:12px 18px">${E(u)}</button>`).join('')}</div></div>
      <div class="card"><h2>Serviço <span class="ob">* obrigatório</span></h2>
        <select class="in ob" id="servico"><option value="">— escolha o serviço —</option>${CFG.servicosFiltro.map((s) => `<option>${E(s)}</option>`).join('')}</select>
        <label class="campo">Data do serviço<input type="date" class="in" id="fdata" value="${hoje}" max="${hoje}"></label></div>
      <div class="card"><h2>Medições</h2><div class="grade">
        <label class="campo">Camada retirada<input class="in" id="camada" inputmode="decimal"><span class="un">cm (raspagem; em branco = padrão)</span></label>
        <label class="campo">Altura do leito medida<input class="in" id="altura" inputmode="decimal"><span class="un">cm</span></label>
        <label class="campo">Turbidez água filtrada<input class="in" id="turb" inputmode="decimal"><span class="un">uT</span></label></div></div>
      <div class="card"><h2>Observações</h2><textarea class="in" id="fobs"></textarea></div>
      <div class="card"><h2>Últimos serviços nesta ETA</h2>${ult.length ? `<table class="tb"><tr><th>Data</th><th>Filtro</th><th>Serviço</th><th>Servidor</th><th></th></tr>${ult.map((f) => `<tr><td>${U.fmtDM(f.data)}</td><td>${E(f.unidade)}</td><td>${E(f.servico)}</td><td>${E(f.por)}</td><td>${f.em.slice(0, 10) === hoje && f.por === Sessao.atual().nome ? `<button class="bt leve peq" data-acao="apagafiltro" data-id="${f.id}">Apagar</button>` : ''}</td></tr>`).join('')}</table>` : '<div class="peq">Nenhum serviço registrado.</div>'}</div>
    </main>${rodape(`#/eta/${n}`, '<button class="bt pri" data-acao="salvar">Salvar serviço</button>')}`;
  },
  depois(n) {
    const eta = ETA.get(n);
    App.salvarAtual = async () => {
      const serv = $('#servico').value; const erros = [];
      if (!serv) erros.push('Escolha o serviço');
      const num = (id, nome) => { const x = U.num($(`#${id}`).value); if (x !== null && (isNaN(x) || x < 0 || x > 1000)) { erros.push(`${nome}: número inválido`); return null; } return x; };
      const camada = num('camada', 'Camada retirada'), altura = num('altura', 'Altura do leito'), turb = num('turb', 'Turbidez');
      const data = $('#fdata').value || U.hoje(); if (data > U.hoje()) erros.push('Data do serviço no futuro');
      if (erros.length) { await avisar('Confira antes de salvar:\n• ' + erros.join('\n• ')); return false; }
      const s = Sessao.atual();
      const f = { id: U.uid(), n: eta.n, data, unidade: App.unid, servico: serv, camada, altura, turb, obs: $('#fobs').value.trim(), por: s.nome, em: U.agoraISO() };
      await S.salvarFiltro(f); await S.registrar('filtro', s.nome, `${eta.nomeFicha} ${U.fmtData(data)} – ${f.unidade}: ${serv}`);
      toast('Serviço salvo.'); ir(`#/eta/${n}`); return true;
    };
  },
};

/* ---------- 4 · parada e retorno ---------- */
ROTAS.parada = {
  html(n) {
    const eta = ETA.get(n);
    if (ETA.paradaAberta(n)) { setTimeout(() => ir(`#/bloq/${n}`)); return ''; }
    return `${cab2('Registrar parada da ETA', eta.nomeFicha)}
    <main data-form="parada">
      <div class="card"><h2>Quando a ETA parou</h2><div class="grade2">
        <label class="campo"><span>Data <span style="color:var(--vermelho)">*</span></span><input type="date" class="in ob" id="pdata" value="${U.hoje()}" max="${U.hoje()}"></label>
        <label class="campo"><span>Hora <span style="color:var(--vermelho)">*</span></span><input type="time" class="in ob" id="phora" value="${U.agoraHM()}"></label></div></div>
      <div class="card"><h2>Motivo <span class="ob">* obrigatório</span></h2><select class="in ob" id="pmotivo"><option value="">— escolha o motivo —</option>${CFG.motivosParada.map((m) => `<option>${E(m)}</option>`).join('')}</select></div>
      <div class="card"><h2>Observações</h2><textarea class="in" id="pobs"></textarea></div>
    </main>${rodape(`#/eta/${n}`, '<button class="bt verm" data-acao="salvar">Registrar parada</button>')}`;
  },
  depois(n) {
    const eta = ETA.get(n);
    App.salvarAtual = async () => {
      const d = $('#pdata').value, h = $('#phora').value, m = $('#pmotivo').value; const erros = [];
      if (!d) erros.push('Data da parada'); if (!h) erros.push('Hora da parada'); if (!m) erros.push('Motivo');
      if (d && h && `${d}T${h}` > `${U.hoje()}T${U.agoraHM()}`) erros.push('A parada não pode estar no futuro');
      if (erros.length) { await avisar('Preencha:\n• ' + erros.join('\n• ')); return false; }
      const s = Sessao.atual();
      const p = { id: U.uid(), n: eta.n, ini: `${d}T${h.slice(0, 5)}`, fim: null, motivo: m, obs: $('#pobs').value.trim(), por: s.nome, em: U.agoraISO() };
      await S.salvarParada(p); await S.registrar('parada', s.nome, `${eta.nomeFicha} parou ${U.fmtData(d)} ${h} – ${m}`);
      toast('Parada registrada. A ETA ficou bloqueada até o retorno.'); ir(`#/bloq/${n}`); return true;
    };
  },
};
ROTAS.bloq = {
  html(n) {
    const eta = ETA.get(n); const p = ETA.paradaAberta(n);
    if (!p) { setTimeout(() => ir(`#/eta/${n}`)); return ''; }
    const blocos = ['Visita, vazão e dosadores', 'Análises – água tratada', 'Produtos químicos – usado', ...(eta.unidades.length ? ['Limpeza / serviço nos filtros'] : [])];
    return `${cab2(eta.nomeFicha, eta.descricao)}
    <main data-form="retorno">
      <div class="card" style="background:var(--vermelho);color:#fff"><div style="font-size:26px;font-weight:800">ETA PARADA</div>
        <div style="font-size:17px">Desde ${U.fmtData(p.ini)} às ${U.fmtHora(p.ini)} • Motivo: ${E(p.motivo)}<br>Registrado por ${E(p.por)}${p.obs ? '<br>' + E(p.obs) : ''}</div></div>
      <div class="card"><h2>Retorno à operação</h2><div class="grade2">
        <label class="campo"><span>Data do retorno <span style="color:var(--vermelho)">*</span></span><input type="date" class="in ob" id="rdata" value="${U.hoje()}" min="${p.ini.slice(0, 10)}" max="${U.hoje()}"></label>
        <label class="campo"><span>Hora do retorno <span style="color:var(--vermelho)">*</span></span><input type="time" class="in ob" id="rhora" value="${U.agoraHM()}"></label></div>
        <button class="bt verde" data-acao="salvar">Registrar retorno e liberar lançamentos</button></div>
      <a class="item" href="#/receb/${n}"><span style="flex:1"><span class="nome" style="display:block;font-size:19px">Produtos químicos – recebido na ETA</span><span class="peq">Entrega de produto durante a parada</span></span><span class="tag ok">Liberado ›</span></a>
      <div class="card">${blocos.map((b) => `<div style="display:flex;justify-content:space-between;font-weight:700;color:var(--cinza)"><span>${E(b)}</span><span class="tag pend">Bloqueado</span></div>`).join('')}</div>
    </main>${rodape('#/inicio')}`;
  },
  depois(n) {
    const eta = ETA.get(n); const p = ETA.paradaAberta(n); if (!p) return;
    App.salvarAtual = async () => {
      const d = $('#rdata').value, h = $('#rhora').value;
      if (!d || !h) { await avisar('Preencha a data e a hora do retorno.'); return false; }
      const fim = `${d}T${h.slice(0, 5)}`;
      if (fim <= p.ini) { await avisar('O retorno deve ser depois da parada.'); return false; }
      if (fim > `${U.hoje()}T${U.agoraHM()}`) { await avisar('O retorno não pode estar no futuro.'); return false; }
      const s = Sessao.atual(); const min = Math.round(U.minutos(fim) - U.minutos(p.ini));
      await S.salvarParada({ ...p, fim, fimPor: s.nome, fimEm: U.agoraISO() });
      await S.registrar('retorno', s.nome, `${eta.nomeFicha} voltou ${U.fmtData(d)} ${h} (parada de ${Math.floor(min / 60)} h ${min % 60} min)`);
      toast(`Retorno registrado – parada de ${Math.floor(min / 60)} h ${min % 60} min.`); ir(`#/eta/${n}`); return true;
    };
  },
};
ROTAS.receb = {
  html(n) {
    const eta = ETA.get(n); const hoje = U.hoje(); const r = ETA.dia(n, hoje) || { v: {} };
    return `${cab2('Produtos químicos – recebido na ETA', eta.nomeFicha)}
    <main data-form="receb"><div class="card"><h2>Recebido hoje (${U.fmtData(hoje)})</h2><div class="grade2">
      ${eta.produtos.map((p) => (Prod.dens(eta, p) ? campoKg(p, Prod.kgDe(eta, p, r), `${p.nome} – recebido`) : campo({ ...eta.cols.find((c) => c.col === p.rec), label: `${p.nome} – recebido` }, r.v[p.rec]))).join('')}</div></div></main>
    ${rodape(ETA.paradaAberta(n) ? `#/bloq/${n}` : `#/eta/${n}`, '<button class="bt pri" data-acao="salvar">Salvar recebido</button>')}`;
  },
  depois(n) {
    const eta = ETA.get(n);
    App.salvarAtual = async () => {
      const hoje = U.hoje(); const s = Sessao.atual(); const id = ETA.idDia(eta.n, hoje);
      const ant = S.diario[id]; const v = { ...(ant ? ant.v : {}) }; const erros = []; const mud = [];
      const kgAnt = { ...((ant && ant.kg) || {}) };
      for (const p of eta.produtos) {
        if (Prod.dens(eta, p)) {
          const x = lerKg(eta, p); const k0 = ant ? Prod.kgDe(eta, p, ant) : null;
          if (x.erro) { erros.push(x.erro); continue; }
          if (String(k0 ?? '') !== String(x.kg ?? '')) mud.push(`${p.nome} recebido: ${k0 === null ? '—' : U.fmtNum(k0) + ' kg'} → ${x.kg === null ? '—' : U.fmtNum(x.kg) + ' kg'}`);
          if (x.kg === null) { delete v[p.rec]; delete kgAnt[p.rec]; } else { v[p.rec] = Prod.kgParaL(eta, p, x.kg); kgAnt[p.rec] = x.kg; }
          continue;
        }
        const c = eta.cols.find((x) => x.col === p.rec); const x = lerNum($(`[data-campo="${p.rec}"]`), c);
        if (x.erro) erros.push(x.erro); else { if (String(v[p.rec] ?? '') !== String(x.v ?? '')) mud.push(`${p.nome} recebido: ${v[p.rec] === undefined ? '—' : U.fmtNum(v[p.rec])} → ${x.v === null ? '—' : U.fmtNum(x.v)}`); if (x.v === null) delete v[p.rec]; else v[p.rec] = x.v; }
      }
      if (erros.length) { await avisar(erros.join('\n')); return false; }
      if (!mud.length) { toast('Nada mudou.'); ir(`#/bloq/${n}`); return true; }
      const rec = ant ? { ...ant, v, kg: kgAnt, por: s.nome, em: U.agoraISO(), hist: [...(ant.hist || []), { em: U.agoraISO(), por: s.nome, mud }] } : { id, n: eta.n, data: hoje, v, kg: kgAnt, alt: [], servidor: null, por: s.nome, em: U.agoraISO(), criadoPor: s.nome, criadoEm: U.agoraISO(), hist: [] };
      await S.salvarDiario(rec); await S.registrar(ant ? 'correcao' : 'lancamento', s.nome, `${eta.nomeFicha} ${U.fmtData(hoje)}: ${mud.join('; ')}`);
      toast('Recebido salvo.'); ir(ETA.paradaAberta(n) ? `#/bloq/${n}` : '#/inicio'); return true;
    };
  },
};

/* ---------- 5 · panorama ---------- */
const Panorama = {
  levar() {
    const l = [];
    for (const e of CFG.etas) for (const p of e.produtos) { const x = Estoque.de(e, p); if (x.alerta) l.push({ e, p, x }); }
    return l.sort((a, b) => a.x.dias - b.x.dias);
  },
  resumo() { const paradas = CFG.etas.filter((e) => ETA.paradaAberta(e.n)).length; return { operando: 9 - paradas, paradas, levar: Panorama.levar().length }; },
};
ROTAS.panorama = {
  html() {
    const hoje = U.hoje(); const lev = Panorama.levar(); const res = Panorama.resumo();
    let total = 0;
    const cards = CFG.etas.map((e) => {
      const p = ETA.paradaAberta(e.n); const vz = p ? null : Vazao.atual(e); if (vz && vz.ls) total += vz.ls;
      const regs = ETA.registrosDe(e.n).filter((r) => r.v.D); const ult = regs[regs.length - 1];
      const retornos = S.paradas.filter((x) => x.n === e.n && x.fim); const ultRet = retornos[retornos.length - 1];
      const sit = p ? `<span class="tag parada">PARADA desde ${U.fmtDM(p.ini)} ${U.fmtHora(p.ini)} • ${E(p.motivo)}</span>` : `<span class="tag ok">Operando${ultRet ? ` há ${U.diasEntre(ultRet.fim, hoje)} d (retorno ${U.fmtDM(ultRet.fim)})` : ''}</span>`;
      const chips = [];
      for (const u of e.unidades) {
        if (u.startsWith('Filtro lento')) { const s = Filtros.situacao(e.n, u); chips.push(`<span class="chip ${s.tom === 'ok' ? 'ok' : s.tom === 'atencao' ? 'amb' : 'neutro'}">F${u.slice(-1)} ${E(s.txt)}</span>`); }
        else if (u === 'Filtro de zeólita') chips.push('<span class="chip neutro">Zeólita (pressurizado) – retrolavagem automática por volume</span>');
        else { const r = Filtros.ultimaRetroCoxia(); chips.push(`<span class="chip ${r && U.diasEntre(r.data, hoje) <= 7 ? 'ok' : 'amb'}">Filtro pressurizado – retrolavagem manual a cada visita${r ? `: ${U.fmtDM(r.data)} ${E(r.hora)} • ${U.fmtNum(r.min)} min` : ': sem registro'}</span>`); }
      }
      const prods = e.produtos.map((pr) => { const x = Estoque.de(e, pr); if (x.semInicial) return `<span class="chip neutro">${E(pr.nome)}: estoque inicial não informado</span>`;
        return `<span class="chip ${x.vermelho ? 'verm' : x.alerta ? 'amb' : 'ok'}">${E(pr.nome)}: ${U.fmtNum(x.est, 0)} ${pr.un}${x.dias !== null ? ` • ${U.fmtNum(x.dias, 0)} d` : ' • sem consumo'}</span>`; });
      return `<div class="pan-eta${p ? ' parada' : ''}"><div class="lin"><a class="nm" href="#/${p ? 'bloq' : 'eta'}/${e.n}">ETA ${e.n} – ${E(e.nome)}</a>${sit}</div>
        <div class="peq">${vz && vz.ls ? `<b style="color:var(--azul);font-size:17px">${U.fmtNum(vz.ls, 2)} L/s • ${U.fmtNum(vz.ls * 86.4, 0)} m³/dia</b> (${E(vz.como)})${vz.data !== hoje && ETA.calhaObrigatoria(e) ? ' <b style="color:var(--vermelho)">• calha sem leitura hoje</b>' : ''}` : p ? '' : 'Vazão: sem medição suficiente'}</div>
        <div class="peq">Última visita: ${ult ? `${U.fmtDM(ult.data)} às ${E(ult.v.D)} • ${E(ult.servidor || ult.por)}` : '—'}</div>
        ${chips.length ? `<div class="chips">${chips.join('')}</div>` : ''}<div class="chips">${prods.join('')}</div></div>`;
    }).join('');
    return `${cab2('Panorama das ETAs', dataLonga())}
    <main>
      <div class="kpi"><div><b>${res.operando}</b><span>operando (de 9)</span></div><div><b style="color:${res.paradas ? 'var(--vermelho)' : 'var(--azul)'}">${res.paradas}</b><span>parada(s)</span></div><div><b>${U.fmtNum(total, 1)}</b><span>L/s • ${U.fmtNum(total * 86.4, 0)} m³/dia</span></div><div><b style="color:${lev.length ? 'var(--ambar)' : 'var(--azul)'}">${lev.length}</b><span>produto(s) para levar</span></div></div>
      <div class="card"><h2>Levar na próxima visita</h2>${lev.length ? `<table class="tb"><tr><th>ETA</th><th>Produto</th><th>Na ETA</th><th>Dura</th><th>Levar</th></tr>${lev.map(({ e, p, x }) => `<tr style="${x.vermelho ? 'color:var(--vermelho);font-weight:700' : ''}"><td>${E(e.nome)}</td><td>${E(p.nome)}</td><td>${U.fmtNum(x.est, 0)} ${p.un}</td><td>${U.fmtNum(x.dias, 0)} d</td><td><b>${U.fmtNum(x.levar, 0)} kg</b></td></tr>`).join('')}</table>` : '<div class="peq">Nenhum produto com estoque baixo.</div>'}</div>
      ${cards}
    </main>${rodape('#/inicio')}`;
  },
};

/* ---------- tabela de vazão da calha triangular (consulta) ---------- */
ROTAS.calha = {
  html() {
    const n2 = (v, d) => U.fmtNum(v, d);
    const ult = CFG.etas.filter((e) => ETA.colCalha(e)).map((e) => {
      const p = ETA.paradaAberta(e.n); const vz = p ? null : Vazao.atual(e);
      const ok = vz && vz.como && vz.como.startsWith('calha');
      const val = p ? '<b style="color:var(--vermelho)">PARADA</b>' : ok ? `<b style="color:var(--vermelho);font-size:18px">${n2(vz.ls, 2)} L/s</b><span class="peq">${E(vz.como.replace('calha ', ''))}</span>` : '<span class="peq">sem leitura</span>';
      return `<div class="cal-eta"><span class="nm">${E(e.nome)}</span>${val}</div>`;
    }).join('');
    const T = CFG.calhaTabela; const meio = Math.ceil(T.length / 2);
    const tab = (rows) => `<div class="cal-tab"><span class="h">cm</span><span class="h">L/s</span><span class="h">m³/h</span><span class="h">m³/dia</span>${rows.map(([cm, ls]) => `<span class="cm">${n2(cm, 0)}</span><span class="ls">${n2(ls, 2)}</span><span>${n2(ls * 3.6, 1)}</span><span>${n2(ls * 86.4, 0)}</span>`).join('')}</div>`;
    return `${cab2('Tabela de vazão – calha triangular')}
    <main>
      <div class="card"><h2>Última leitura</h2><div class="cal-ult">${ult}</div></div>
      <div class="card"><h2>Lâmina d'água × vazão</h2><div class="cal-duas">${tab(T.slice(0, meio))}${tab(T.slice(meio))}</div>
        <div class="peq">Vertedor triangular 90° • entre os valores o app interpola</div></div>
    </main>${rodape('#/inicio')}`;
  },
};

/* ---------- 6 · fim do mês ---------- */
ROTAS.exportar = {
  html(sel) {
    const hoje = U.hoje(); const d = new Date();
    const meses = []; for (let i = 0; i < 13; i++) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); meses.push(`${x.getFullYear()}-${U.pad(x.getMonth() + 1)}`); }
    sel = sel || meses[0]; const [ano, mes] = sel.split('-').map(Number);
    const ndias = sel === hoje.slice(0, 7) ? d.getDate() : U.diasNoMes(ano, mes);
    const linhas = CFG.etas.map((e) => {
      let lanc = 0, alert = 0, semCalha = 0;
      for (let dd = 1; dd <= ndias; dd++) {
        const r = ETA.dia(e.n, `${sel}-${U.pad(dd)}`); if (r && r.v.D) { lanc++; alert += alertasRegistro(e, r).length; const c = ETA.colCalha(e); if (c && c.obrig && r.v[c.col] === undefined) semCalha++; }
      }
      const parado = S.paradas.filter((p) => p.n === e.n && p.ini.startsWith(sel)).length;
      const falta = ndias - lanc;
      return `<tr><td>${E(e.nomeFicha)}</td><td>${lanc} de ${ndias}</td><td>${alert || '—'}${semCalha ? ` • ${semCalha} sem calha` : ''}</td><td style="color:${falta ? 'var(--ambar)' : 'var(--verde)'};font-weight:700">${falta ? `${falta} dia(s) sem lançamento${parado ? ' (houve parada)' : ''}` : 'Completo'}</td></tr>`;
    }).join('');
    const abertas = S.paradas.filter((p) => !p.fim);
    return `${cab2('Fim do mês – exportar', 'Arquivo para a chefia importar nos controles')}
    <main>
      <div class="card"><h2>Mês</h2><select class="in" id="mes" data-acao-change="mes">${meses.map((m) => `<option value="${m}"${m === sel ? ' selected' : ''}>${U.meses[Number(m.slice(5)) - 1]}/${m.slice(0, 4)}</option>`).join('')}</select></div>
      <div class="card"><h2>Conferência do mês</h2><table class="tb"><tr><th>ETA</th><th>Dias lançados</th><th>Alertas</th><th>Situação</th></tr>${linhas}</table>
        ${abertas.length ? `<div class="aviso amb">ETA parada sem retorno: ${E(abertas.map((p) => ETA.get(p.n).nome).join(', '))}. O retorno entra no arquivo quando for registrado – reenvie o arquivo depois.</div>` : ''}
        <div class="peq">O arquivo leva todos os lançamentos de ${ano} até hoje (mesmo modelo da ficha do tablet, REV17). Na chefia, o importador usa o mês escolhido lá.</div></div>
      <button class="bt pri" data-acao="gerar" data-ano="${ano}" data-mes="${sel}">Gerar arquivo de ${U.meses[mes - 1]}/${ano}</button>
      <div id="gerado"></div>
    </main>${rodape('#/inicio')}`;
  },
};
async function gerarArquivo(ano, mes) {
  const box = $('#gerado'); if (window.MODO_DEMO) { box.innerHTML = '<div class="aviso amb">Na demonstração o arquivo não é gerado. No tablet, este botão gera a ficha FICHAS_DIGITAIS_ETAs_INTERIOR_TABLET.xlsx.</div>'; return; }
  box.innerHTML = '<div class="aviso azul">Gerando o arquivo…</div>';
  try {
    const { blob, resumo } = await Ficha.gerar(ano);
    App.arquivo = blob; const s = Sessao.atual();
    await S.registrar('exportacao', s.nome, `${U.meses[Number(mes.slice(5)) - 1]}/${ano}: ${resumo.dias} dia(s) de ETA, ${resumo.paradas} parada(s), ${resumo.filtros} serviço(s) nos filtros`);
    box.innerHTML = `<div class="card" style="border:3px solid var(--verde)"><div style="font-size:19px;font-weight:800;color:var(--verde)">Arquivo gerado: ${Ficha.NOME}</div>
      <div class="peq">${resumo.dias} dia(s) de ETA • ${resumo.paradas} parada(s) • ${resumo.filtros} serviço(s) nos filtros${resumo.excessoParadas || resumo.excessoFiltros ? ' • ⚠ passou do limite de linhas da ficha' : ''}. Na chefia: salvar na pasta RECEBIDAS (sem renomear) e importar.</div>
      <div class="grade2"><button class="bt" data-acao="baixar">Salvar no tablet</button><button class="bt verde" data-acao="compartilhar">Enviar (WhatsApp, e-mail…)</button></div>
      <div class="peq" id="envio"></div></div>`;
  } catch (e) { box.innerHTML = `<div class="aviso verm">Não foi possível gerar o arquivo: ${E(e.message)}</div>`; }
}
function baixar(blob, nome) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
async function compartilhar(blob, nome, tipo) {
  const f = new File([blob], nome, { type: tipo || blob.type });
  if (navigator.canShare && navigator.canShare({ files: [f] })) {
    try { await navigator.share({ files: [f], title: nome }); return 'ok'; } catch (e) { if (e.name === 'AbortError') return 'cancelado'; }
  }
  baixar(blob, nome); return 'baixado';
}

/* ---------- cópia de segurança ---------- */
ROTAS.copia = {
  html() {
    const cb = S.kv.ultimaCopia;
    return `${cab2('Cópia de segurança', 'Todos os dados deste tablet')}
    <main><div class="card"><div style="font-size:18px">Última cópia: <b>${cb ? `${U.fmtData(cb)} às ${U.fmtHora(cb)}` : 'nunca'}</b></div>
      <div class="peq">Guarde a cópia fora do tablet (envie para o e-mail ou WhatsApp da chefia). Para voltar uma cópia: Administração › Restaurar cópia.</div>
      <div class="grade2"><button class="bt" data-acao="copiabaixar">Salvar no tablet</button><button class="bt verde" data-acao="copiaenviar">Enviar (WhatsApp, e-mail…)</button></div></div></main>${rodape('#/inicio')}`;
  },
};
async function blobCopia() {
  const dados = { app: 'SAMAE ETAs do Interior', versao: 1, ficha: CFG.versaoFicha, gerado: U.agoraISO(), kv: { ...S.kv, sessao: null }, diario: Object.values(S.diario), paradas: S.paradas, filtros: S.filtros, log: S.log };
  return new Blob([JSON.stringify(dados)], { type: 'application/json' });
}
async function fazerCopia(enviar) {
  const b = await blobCopia(); const nome = `SAMAE_INTERIOR_COPIA_${U.hoje()}.json`;
  const r = enviar ? await compartilhar(b, nome, 'application/json') : (baixar(b, nome), 'baixado');
  if (r !== 'cancelado') { await S.setKV('ultimaCopia', U.agoraISO()); await S.registrar('copia', Sessao.atual() ? Sessao.atual().nome : '', nome); toast(r === 'ok' ? 'Cópia enviada.' : 'Cópia salva em Downloads.'); render(); }
}

/* ---------- administração ---------- */
function cabAdm(tit) { return cab2(tit, '🔒 Acesso restrito • fecha sozinho após 5 min sem uso'); }
ROTAS.admin = {
  html(sub, ...a) {
    if (!sub) {
      App.pin = ''; App.pin1 = ''; App.etapaPin = 1; App.pinNome = '__admin__'; App.pinModo = S.kv.admin ? 'admin' : 'admincriar';
      return telaPin('Administração', S.kv.admin ? 'PIN de acesso restrito' : 'Primeiro uso', S.kv.admin ? 'Digite o PIN de acesso restrito' : 'Crie o PIN de acesso restrito');
    }
    App.adminAte = Date.now() + 5 * 60000;
    return (ADM[sub] || ADM.menu).html(...a);
  },
  depois(sub, ...a) { if (sub && ADM[sub] && ADM[sub].depois) ADM[sub].depois(...a); },
};
async function teclaAdmin(t) {
  if (t === 'x') { App.pin = App.pin.slice(0, -1); atualizarPinbox(); return; }
  if (App.pin.length >= 4) return; App.pin += t; atualizarPinbox(); if (App.pin.length < 4) return;
  const msg = $('#pinmsg'); const quem = Sessao.atual() ? Sessao.atual().nome : '';
  if (App.pinModo === 'admin') {
    if (await hashPin('__admin__', App.pin) === S.kv.admin.h) { App.adminAte = Date.now() + 5 * 60000; await S.registrar('admin', quem, 'acesso à Administração'); App.pin = ''; ir('#/admin/menu'); return; }
    await S.registrar('pin_errado', quem, 'PIN de acesso restrito não conferiu'); msg.textContent = 'PIN não confere.'; msg.style.color = 'var(--vermelho)'; setTimeout(() => { App.pin = ''; atualizarPinbox(); }, 350); return;
  }
  if (App.etapaPin === 1) { App.pin1 = App.pin; App.pin = ''; App.etapaPin = 2; setTimeout(atualizarPinbox, 200); $('.card div').textContent = 'Digite o mesmo PIN de novo'; return; }
  if (App.pin !== App.pin1) { msg.textContent = 'Os dois PINs não são iguais. Comece de novo.'; msg.style.color = 'var(--vermelho)'; App.pin = ''; App.pin1 = ''; App.etapaPin = 1; setTimeout(atualizarPinbox, 300); return; }
  await S.setKV('admin', { h: await hashPin('__admin__', App.pin), criado: U.agoraISO() });
  await S.registrar('admin', quem, App.pinModo === 'admintroca' ? 'PIN de acesso restrito trocado' : 'PIN de acesso restrito criado');
  App.adminAte = Date.now() + 5 * 60000; App.pin = ''; toast('PIN de acesso restrito gravado.'); ir('#/admin/menu');
}
const ADM = {};
ADM.menu = { html: () => `${cabAdm('Administração')}<main><div class="lista">
  ${[['equipe', 'Equipe', 'nomes, situação e PIN de cada servidor'], ['estoque', 'Estoque inicial e limites do Panorama', 'contagem dos produtos em cada ETA e limites para levar'], ['acessos', 'Registro de acessos e lançamentos', 'entradas, saídas, PIN errado, correções'], ['restaurar', 'Restaurar cópia de segurança', 'voltar os dados de uma cópia'], ['trocapin', 'Trocar o PIN de acesso restrito', '']].map(([k, t, s]) => `<a class="item" href="#/admin/${k}"><span style="flex:1"><span class="nome" style="display:block">${t}</span><span class="peq">${s}</span></span><span style="font-size:26px;color:var(--azul)">›</span></a>`).join('')}
  </div></main>${rodape(Sessao.atual() ? '#/inicio' : '#/login', '<button class="bt pri" data-acao="saiadm">Sair da administração</button>')}` };
ADM.trocapin = { html() { App.pin = ''; App.pin1 = ''; App.etapaPin = 1; App.pinModo = 'admintroca'; App.pinNome = '__admin__'; return telaPin('Trocar PIN de acesso restrito', '', 'Digite o novo PIN de acesso restrito'); } };
ADM.equipe = {
  html() {
    const pinTxt = (nome) => { const p = S.kv.pins[nome]; if (!p || !p.h) return 'ainda não criado'; return p.refeito ? `refeito pelo servidor em ${U.fmtDM(p.refeito)}` : `criado em ${U.fmtDM(p.criado)}`; };
    return `${cabAdm('Equipe')}<main data-form="equipe"><div class="aviso azul">Mesmo nome e posição do MENU do controle operacional (a posição define a coluna das horas adicionais).</div>
    ${S.kv.equipe.map((e) => `<div class="card" style="gap:8px"><div style="display:flex;gap:12px;align-items:center"><b style="font-size:20px;width:34px">${e.pos}</b><input class="in" data-eq="${e.pos}" data-k="nome" value="${E(e.nome)}" placeholder="— vaga —" style="font-size:19px"></div>
      <div class="grade" style="align-items:center"><select class="in" data-eq="${e.pos}" data-k="onde" style="height:48px;font-size:16px">${['Interior', 'ETA 1', 'Chefia', 'Laboratório', ''].map((o) => `<option value="${o}"${o === e.onde ? ' selected' : ''}>${o === 'Chefia' ? 'Administração' : o || '—'}</option>`).join('')}</select>
      <label style="display:flex;gap:8px;align-items:center;font-weight:700"><input type="checkbox" data-eq="${e.pos}" data-k="ativo" ${e.ativo ? 'checked' : ''} style="width:26px;height:26px"> Ativo</label>
      <span class="peq">PIN: ${pinTxt(e.nome)} ${e.nome && S.kv.pins[e.nome] ? `<button class="bt leve peq" data-acao="apagapin" data-nome="${E(e.nome)}">Apagar PIN</button>` : ''}</span></div></div>`).join('')}
    </main>${rodape('#/admin/menu', '<button class="bt pri" data-acao="salvar">Salvar equipe</button>')}`;
  },
  depois() {
    App.salvarAtual = async () => {
      const eq = S.kv.equipe.map((e) => ({ ...e })); const mud = [];
      for (const e of eq) {
        const nome = $(`[data-eq="${e.pos}"][data-k="nome"]`).value.trim().replace(/\s+/g, ' '), onde = $(`[data-eq="${e.pos}"][data-k="onde"]`).value, ativo = $(`[data-eq="${e.pos}"][data-k="ativo"]`).checked && !!nome;
        if (nome !== e.nome || onde !== e.onde || ativo !== e.ativo) mud.push(`posição ${e.pos}: ${e.nome || 'vaga'} → ${nome || 'vaga'}${ativo ? '' : ' (inativo)'}`);
        if (e.nome && nome !== e.nome && S.kv.pins[e.nome]) { S.kv.pins[nome] = S.kv.pins[e.nome]; delete S.kv.pins[e.nome]; }
        Object.assign(e, { nome, onde, ativo });
      }
      const nomes = eq.filter((e) => e.nome).map((e) => e.nome); if (new Set(nomes).size !== nomes.length) { await avisar('Há nomes repetidos na equipe.'); return false; }
      await S.setKV('equipe', eq); await S.setKV('pins', S.kv.pins);
      if (mud.length) await S.registrar('equipe', Sessao.atual() ? Sessao.atual().nome : 'Administração', mud.join('; '));
      toast('Equipe salva.'); ir('#/admin/menu'); return true;
    };
  },
};
ADM.estoque = {
  html() {
    const L = S.kv.limites;
    return `${cabAdm('Estoque inicial e limites')}<main data-form="estoque">
    <div class="card"><h2>Limites do Panorama</h2><div class="grade4">
      <label class="campo">Levar quando durar até<input class="in" id="lim-levar" inputmode="decimal" value="${L.levar}"><span class="un">dias</span></label>
      <label class="campo">Vermelho quando durar até<input class="in" id="lim-vermelho" inputmode="decimal" value="${L.vermelho}"><span class="un">dias</span></label>
      <label class="campo">Levar o suficiente para<input class="in" id="lim-alvo" inputmode="decimal" value="${L.alvo}"><span class="un">dias</span></label>
      <label class="campo">Arredondar de<input class="in" id="lim-arred" inputmode="decimal" value="${L.arred}"><span class="un">L ou kg</span></label></div></div>
    ${CFG.etas.map((e) => { const x = S.kv.estoque[e.n] || {}; return `<div class="card"><h2>${E(e.nomeFicha)}</h2><div class="grade">
      <label class="campo">Data da contagem<input type="date" class="in" data-est="${e.n}" data-k="data" value="${x.data || ''}"></label>
      ${e.produtos.map((p) => `<label class="campo">${E(p.nome)}<input class="in" data-est="${e.n}" data-p="${E(p.nome)}" inputmode="decimal" value="${x.qtd && x.qtd[p.nome] !== undefined ? E(U.fmtNum(x.qtd[p.nome])) : ''}"><span class="un">kg na ETA nessa data</span></label>`).join('')}</div></div>`; }).join('')}
    </main>${rodape('#/admin/menu', '<button class="bt pri" data-acao="salvar">Salvar</button>')}`;
  },
  depois() {
    App.salvarAtual = async () => {
      const L = {}; const erros = [];
      for (const k of ['levar', 'vermelho', 'alvo', 'arred']) { const v = U.num($(`#lim-${k}`).value); if (v === null || isNaN(v) || v <= 0) erros.push(`Limite "${k}" inválido`); else L[k] = v; }
      const est = {};
      for (const e of CFG.etas) {
        const data = $(`[data-est="${e.n}"][data-k="data"]`).value; const qtd = {};
        for (const p of e.produtos) { const v = U.num($(`[data-est="${e.n}"][data-p="${CSS.escape(p.nome)}"]`).value); if (v !== null) { if (isNaN(v) || v < 0) erros.push(`${e.nome} – ${p.nome}: número inválido`); else qtd[p.nome] = v; } }
        if (Object.keys(qtd).length && !data) erros.push(`${e.nome}: informe a data da contagem`);
        if (data || Object.keys(qtd).length) est[e.n] = { data, qtd };
      }
      if (erros.length) { await avisar(erros.join('\n')); return false; }
      await S.setKV('limites', L); await S.setKV('estoque', est); toast('Salvo.'); ir('#/admin/menu'); return true;
    };
  },
};
ADM.acessos = {
  html(filtro) {
    const nomes = { entrada: 'Entrada com PIN', saida: 'Saída', pin_errado: 'PIN errado', pin_criado: 'PIN criado', pin_refeito: 'PIN refeito', admin: 'Administração', lancamento: 'Lançamento', correcao: 'Correção', parada: 'Parada', retorno: 'Retorno', filtro: 'Filtro', exportacao: 'Exportação', copia: 'Cópia', equipe: 'Equipe' };
    const l = S.log.filter((x) => !filtro || x.nome === filtro).slice(-300).reverse();
    return `${cabAdm('Registro de acessos e lançamentos')}<main>
    <select class="in" id="filtrolog"><option value="">Todos os servidores</option>${S.kv.equipe.filter((e) => e.nome).map((e) => `<option${e.nome === filtro ? ' selected' : ''}>${E(e.nome)}</option>`).join('')}</select>
    <div class="card" style="padding:8px"><table class="tb"><tr><th>Data</th><th>Evento</th><th>Servidor</th><th>Detalhe</th></tr>${l.map((x) => `<tr${x.tipo === 'pin_errado' || x.tipo === 'correcao' ? ' style="color:var(--ambar)"' : ''}><td>${U.fmtDM(x.em)} ${x.em.slice(11, 16)}</td><td>${nomes[x.tipo] || x.tipo}</td><td>${E(x.nome)}</td><td>${E(x.det)}</td></tr>`).join('') || '<tr><td colspan="4">Nenhum registro.</td></tr>'}</table></div>
    <div class="peq">Os registros também vão na aba ACESSOS do arquivo do fim do mês.</div></main>${rodape('#/admin/menu')}`;
  },
  depois() { $('#filtrolog').onchange = (ev) => ir(`#/admin/acessos/${encodeURIComponent(ev.target.value)}`); },
};
ADM.restaurar = {
  html: () => `${cabAdm('Restaurar cópia de segurança')}<main><div class="card"><div class="aviso amb">Os dados deste tablet serão trocados pelos da cópia escolhida.</div>
    <input type="file" id="arqcopia" accept=".json,application/json" class="in" style="font-size:16px;padding-top:12px"></div></main>${rodape('#/admin/menu', '<button class="bt verm" data-acao="restaurar">Restaurar</button>')}`,
};
async function restaurar() {
  const f = $('#arqcopia').files[0]; if (!f) { await avisar('Escolha o arquivo da cópia.'); return; }
  let d; try { d = JSON.parse(await f.text()); } catch (e) { await avisar('Arquivo inválido.'); return; }
  if (d.app !== 'SAMAE ETAs do Interior') { await avisar('Este arquivo não é uma cópia do aplicativo das ETAs do interior.'); return; }
  const ok = await perguntar(`Restaurar a cópia de ${U.fmtData(d.gerado)} às ${U.fmtHora(d.gerado)}?\n${d.diario.length} dia(s) de ETA, ${d.paradas.length} parada(s), ${d.filtros.length} serviço(s) nos filtros.\nOs dados atuais deste tablet serão substituídos.`, [{ t: 'Voltar', v: false, cls: 'leve' }, { t: 'Restaurar', v: true, cls: 'verm' }]);
  if (!ok) return;
  for (const l of DB.lojas) await DB.limpar(l);
  for (const [k, v] of Object.entries(d.kv)) if (k !== 'sessao') await DB.put('kv', v, k);
  for (const r of d.diario) await DB.put('diario', r);
  for (const r of d.paradas) await DB.put('paradas', r);
  for (const r of d.filtros) await DB.put('filtros', r);
  for (const r of d.log) await DB.put('log', r);
  const ses = S.kv.sessao; S.kv = {}; S.diario = {}; S.paradas = []; S.filtros = []; S.log = [];
  await S.carregar(); if (ses) await S.setKV('sessao', ses);
  await S.registrar('admin', ses ? ses.nome : '', `cópia restaurada (${d.gerado})`);
  toast('Cópia restaurada.'); ir('#/admin/menu');
}

/* ---------- eventos ---------- */
document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('[data-acao]'); if (!b) return;
  const a = b.dataset.acao;
  if (rota().nome === 'admin') App.adminAte = Date.now() + 5 * 60000;
  if (a === 'tecla') return App.pinNome === '__admin__' ? teclaAdmin(b.dataset.t) : teclaPin(b.dataset.t);
  if (a === 'voltar') {
    if (App.sujo && App.salvarAtual) {
      const r = await perguntar('Sair sem gravar?', [{ t: 'Gravar', v: 'g', cls: 'pri' }, { t: 'Sair sem gravar', v: 's', cls: 'leve' }]);
      if (r === 'g') { await App.salvarAtual(); return; }
    }
    return ir(b.dataset.para);
  }
  if (a === 'salvar' && App.salvarAtual) { b.disabled = true; try { await App.salvarAtual(); } finally { b.disabled = false; } return; }
  if (a === 'sair') { await Sessao.sair(); return ir('#/login'); }
  if (a === 'maisalt') { const h = $$('[data-alt][hidden]')[0]; if (h) h.hidden = false; else toast('Máximo de 3 alterações por dia.'); return; }
  if (a === 'unid') { $$('#unids .chip').forEach((c) => c.classList.toggle('sel', c === b)); App.unid = b.dataset.u; return; }
  if (a === 'apagafiltro') { const f = S.filtros.find((x) => x.id === b.dataset.id); if (await perguntar(`Apagar o serviço "${f.servico}" de ${U.fmtDM(f.data)} (${f.unidade})?`, [{ t: 'Voltar', v: false, cls: 'leve' }, { t: 'Apagar', v: true, cls: 'verm' }])) { await S.apagarFiltro(f.id); await S.registrar('correcao', Sessao.atual().nome, `serviço no filtro apagado: ${ETA.get(f.n).nome} ${U.fmtData(f.data)} ${f.unidade} – ${f.servico}`); render(); } return; }
  if (a === 'gerar') return gerarArquivo(Number(b.dataset.ano), b.dataset.mes);
  if (a === 'baixar') { baixar(App.arquivo, Ficha.NOME); $('#envio').textContent = 'Arquivo salvo em Downloads do tablet.'; return; }
  if (a === 'compartilhar') {
    const r = await compartilhar(App.arquivo, Ficha.NOME);
    $('#envio').innerHTML = r === 'ok' ? 'Enviado.' : r === 'cancelado' ? '' : 'Este tablet não envia a planilha direto: o arquivo foi salvo em Downloads. No WhatsApp, anexe em 📎 › Documento. <a href="whatsapp://send">Abrir o WhatsApp</a>';
    return;
  }
  if (a === 'copiabaixar') return fazerCopia(false);
  if (a === 'copiaenviar') return fazerCopia(true);
  if (a === 'saiadm') { App.adminAte = 0; await S.registrar('admin', Sessao.atual() ? Sessao.atual().nome : '', 'saiu da Administração'); return ir(Sessao.atual() ? '#/inicio' : '#/login'); }
  if (a === 'apagapin') { if (await perguntar(`Apagar o PIN de ${b.dataset.nome}? Ele cria um novo no próximo acesso.`, [{ t: 'Voltar', v: false, cls: 'leve' }, { t: 'Apagar PIN', v: true, cls: 'verm' }])) { delete S.kv.pins[b.dataset.nome]; await S.setKV('pins', S.kv.pins); await S.registrar('equipe', 'Administração', `PIN apagado: ${b.dataset.nome}`); render(); } return; }
  if (a === 'restaurar') return restaurar();
});
document.addEventListener('input', (ev) => { if (ev.target.closest('[data-form]')) App.sujo = true; });
document.addEventListener('change', (ev) => {
  if (ev.target.closest('[data-form]')) App.sujo = true;
  if (ev.target.id === 'mes') ir(`#/exportar/${ev.target.value}`);
});
window.addEventListener('hashchange', render);
setInterval(() => { if (rota().nome === 'admin' && rota().args.length && Date.now() > App.adminAte) { App.adminAte = 0; ir(Sessao.atual() ? '#/inicio' : '#/login'); } }, 15000);

(async () => {
  try { await S.carregar(); } catch (e) { document.body.innerHTML = `<div style="padding:30px;font-size:20px">Não foi possível abrir os dados do tablet: ${E(e.message)}</div>`; return; }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();
