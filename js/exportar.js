/* Gera FICHAS_DIGITAIS_ETAs_INTERIOR_TABLET.xlsx no modelo REV17 (mesmas abas e células) + aba ACESSOS */
'use strict';
const Ficha = {
  NOME: 'FICHAS_DIGITAIS_ETAs_INTERIOR_TABLET.xlsx',
  MODELO: 'ficha/FICHAS_DIGITAIS_ETAs_INTERIOR_TABLET.xlsx',
  serial(dataISO) { const [y, m, d] = dataISO.slice(0, 10).split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000); },
  frac(hm) { const m = U.hmMin(hm); return m === null ? null : m / 1440; },
  xmlEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); },
  linhaDia(dataISO) { const d = U.parseData(dataISO); return CFG.linhas.diarioPrimeira + d.getMonth() * 31 + (d.getDate() - 1); },

  // monta { 'nome da aba': { 'D9': {n: 0.5} | {s: 'texto'} | {vazio: true} } }
  montar(ano) {
    const up = {}; const aba = (n) => (up[n] = up[n] || {});
    const ini = aba('INÍCIO'); ini.E6 = { n: ano };
    S.kv.equipe.slice(0, 8).forEach((e, i) => { ini[`C${18 + i}`] = e.nome ? { s: e.nome } : { vazio: true }; });
    let nDias = 0;
    for (const r of Object.values(S.diario)) {
      if (!r.data.startsWith(String(ano))) continue;
      const eta = ETA.get(r.n); const a = aba(eta.aba); const L = Ficha.linhaDia(r.data); let algum = false;
      for (const c of eta.cols) {
        const v = c.papel === 'servidor' ? r.servidor : r.v[c.col];
        if (v === undefined || v === null || v === '') continue;
        if (c.tipo === 'hora') { const f = Ficha.frac(v); if (f !== null) { a[`${c.col}${L}`] = { n: f }; algum = true; } }
        else if (c.tipo === 'num') { a[`${c.col}${L}`] = { n: Number(v) }; algum = true; }
        else { a[`${c.col}${L}`] = { s: String(v) }; algum = true; }
      }
      (r.alt || []).slice(0, 3).forEach((x, i) => {
        const [ch, cl] = [['BW', 'BX'], ['BY', 'BZ'], ['CA', 'CB']][i];
        if (x.h) a[`${ch}${L}`] = { n: Ficha.frac(x.h) };
        if (x.l !== null && x.l !== undefined) a[`${cl}${L}`] = { n: Number(x.l) };
      });
      if (algum) nDias++;
    }
    const pa = aba('INTERIOR PARADAS'); let lp = CFG.linhas.paradasPrimeira;
    const paradas = S.paradas.filter((p) => p.ini.startsWith(String(ano)));
    for (const p of paradas) {
      if (lp > CFG.linhas.paradasUltima) break;
      pa[`B${lp}`] = { s: ETA.get(p.n).nomeFicha }; pa[`C${lp}`] = { n: Ficha.serial(p.ini) }; pa[`D${lp}`] = { n: Ficha.frac(p.ini.slice(11, 16)) };
      if (p.fim) { pa[`E${lp}`] = { n: Ficha.serial(p.fim) }; pa[`F${lp}`] = { n: Ficha.frac(p.fim.slice(11, 16)) }; }
      pa[`G${lp}`] = { s: p.motivo }; pa[`H${lp}`] = { s: p.por }; if (p.obs) pa[`I${lp}`] = { s: p.obs };
      lp++;
    }
    const fa = aba('INTERIOR FILTROS'); let lf = CFG.linhas.filtrosPrimeira;
    const filtros = S.filtros.filter((f) => f.data.startsWith(String(ano)));
    for (const f of filtros) {
      if (lf > CFG.linhas.filtrosUltima) break;
      fa[`B${lf}`] = { s: ETA.get(f.n).nomeFicha }; fa[`C${lf}`] = { n: Ficha.serial(f.data) }; fa[`D${lf}`] = { s: f.unidade }; fa[`E${lf}`] = { s: f.servico };
      if (typeof f.camada === 'number') fa[`F${lf}`] = { n: f.camada };
      if (typeof f.altura === 'number') fa[`G${lf}`] = { n: f.altura };
      if (typeof f.turb === 'number') fa[`H${lf}`] = { n: f.turb };
      fa[`I${lf}`] = { s: f.por }; if (f.obs) fa[`J${lf}`] = { s: f.obs };
      lf++;
    }
    return { up, resumo: { dias: nDias, paradas: Math.min(paradas.length, CFG.linhas.paradasUltima - CFG.linhas.paradasPrimeira + 1), filtros: Math.min(filtros.length, CFG.linhas.filtrosUltima - CFG.linhas.filtrosPrimeira + 1), excessoParadas: paradas.length > 400, excessoFiltros: filtros.length > 300 } };
  },

  aplicar(xml, cel) {
    const usadas = new Set();
    const out = xml.replace(/<c r="([A-Z]+[0-9]+)"([^>]*?)(\/>|>[\s\S]*?<\/c>)/g, (m, ref, attrs) => {
      const u = cel[ref]; if (!u) return m;
      usadas.add(ref);
      const s = (attrs.match(/ s="(\d+)"/) || [])[0] || '';
      if (u.vazio) return `<c r="${ref}"${s}/>`;
      if (u.s !== undefined) return `<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${Ficha.xmlEsc(u.s)}</t></is></c>`;
      return `<c r="${ref}"${s} t="n"><v>${u.n}</v></c>`;
    });
    const faltando = Object.keys(cel).filter((r) => !usadas.has(r));
    if (faltando.length) throw new Error(`Células não encontradas no modelo: ${faltando.slice(0, 5).join(', ')}`);
    return out;
  },

  abaAcessos(ano) {
    const linhas = [['Data', 'Hora', 'Evento', 'Servidor', 'Detalhe']];
    const nomes = { entrada: 'Entrada com PIN', saida: 'Saída / sessão encerrada', pin_errado: 'PIN errado', pin_criado: 'PIN criado', pin_refeito: 'PIN refeito pelo servidor', admin: 'Administração', lancamento: 'Lançamento', correcao: 'Correção', parada: 'Parada', retorno: 'Retorno', filtro: 'Serviço no filtro', exportacao: 'Fim do mês – exportação', copia: 'Cópia de segurança', equipe: 'Equipe' };
    for (const e of S.log) if (e.em.startsWith(String(ano))) linhas.push([U.fmtData(e.em), e.em.slice(11, 19), nomes[e.tipo] || e.tipo, e.nome, e.det]);
    const col = 'ABCDE';
    const rows = linhas.map((l, i) => `<row r="${i + 1}">${l.map((v, j) => `<c r="${col[j]}${i + 1}" t="inlineStr"><is><t xml:space="preserve">${Ficha.xmlEsc(v ?? '')}</t></is></c>`).join('')}</row>`).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols><col min="1" max="1" width="12" customWidth="1"/><col min="2" max="2" width="10" customWidth="1"/><col min="3" max="3" width="28" customWidth="1"/><col min="4" max="4" width="32" customWidth="1"/><col min="5" max="5" width="70" customWidth="1"/></cols><sheetData>${rows}</sheetData></worksheet>`;
  },

  async gerar(ano) {
    const resp = await fetch(Ficha.MODELO); if (!resp.ok) throw new Error('Modelo da ficha não encontrado no aplicativo.');
    const zip = await JSZip.loadAsync(await resp.arrayBuffer());
    const wbXml = await zip.file('xl/workbook.xml').async('string');
    const rels = await zip.file('xl/_rels/workbook.xml.rels').async('string');
    const alvo = {};
    for (const m of wbXml.matchAll(/<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)) {
      const rel = rels.match(new RegExp(`<Relationship [^>]*Target="([^"]+)"[^>]*Id="${m[2]}"|<Relationship [^>]*Id="${m[2]}"[^>]*Target="([^"]+)"`));
      const t = (rel[1] || rel[2]).replace(/^\//, ''); alvo[m[1].replace(/&amp;/g, '&')] = t.startsWith('xl/') ? t : `xl/${t}`;
    }
    const { up, resumo } = Ficha.montar(ano);
    for (const [aba, cel] of Object.entries(up)) {
      const p = alvo[aba]; if (!p) throw new Error(`Aba ${aba} não existe no modelo.`);
      zip.file(p, Ficha.aplicar(await zip.file(p).async('string'), cel));
    }
    // aba ACESSOS (o importador ignora: não existe nos controles)
    zip.file('xl/worksheets/sheet_acessos.xml', Ficha.abaAcessos(ano));
    zip.file('xl/workbook.xml', wbXml.replace('</sheets>', '<sheet xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" name="ACESSOS" sheetId="99" state="visible" r:id="rIdAcessos"/></sheets>'));
    zip.file('xl/_rels/workbook.xml.rels', rels.replace('</Relationships>', '<Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="/xl/worksheets/sheet_acessos.xml" Id="rIdAcessos"/></Relationships>'));
    const ct = await zip.file('[Content_Types].xml').async('string');
    zip.file('[Content_Types].xml', ct.replace('</Types>', '<Override PartName="/xl/worksheets/sheet_acessos.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'));
    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    return { blob, resumo };
  },
};
