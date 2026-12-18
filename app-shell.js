'use strict';
/* App shell v2 (somente mobile, <=699px): moldura FIXA de aplicativo.
   O documento nunca rola (html/body travados no CSS em 100dvh/overflow hidden);
   barra superior e inferior sao filhas diretas do body e position:fixed;
   cada tela ocupa exatamente o palco entre as barras e o conteudo e paginado
   (uma coisa por tela/cartao, espacamento de aplicativo). Fora do mobile — ou
   sem este script — a pagina se comporta exatamente como antes: todos os nos
   movidos sao restaurados ao lugar original. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

const BRAND = 'BPM Framework';
const ICONS = {
  inicio: '<svg class="i" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>',
  metodo: '<svg class="i" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>',
  guia: '<svg class="i" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>',
  sobre: '<svg class="i" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>'
};
const LABELS = {inicio: 'Início', metodo: 'Método', guia: 'Guia', sobre: 'Sobre'};
const ORDER = ['inicio', 'metodo', 'guia', 'sobre'];
const mq = matchMedia('(max-width:699px)');

let built = false, active = false;
let topbar, tabbar, backdrop, mainEl, titleEl;
const views = {};
let currentView = 'inicio';
const moves = [], tweaks = [], gens = [], classAdds = [], observers = [], cleanups = [];
const dynHidden = new Set();

function h(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function gen(e) { gens.push(e); return e; }
function move(node, parent) {
  if (!node) return;
  moves.push({node, parent: node.parentNode, next: node.nextSibling});
  parent.appendChild(node);
}
function observe(el, fn, opts) {
  const o = new MutationObserver(fn);
  o.observe(el, opts);
  observers.push(o);
  return o;
}
function setH(el, val) { if (el) { tweaks.push({el, prop: 'hidden', val: el.hidden}); el.hidden = val; } }
function setOpen(el, val) { tweaks.push({el, prop: 'open', val: el.open}); el.open = val; }
function addClass(el, cls) { if (el && !el.classList.contains(cls)) { classAdds.push([el, cls]); el.classList.add(cls); } }
function dynHide(el, val) { el.hidden = val; dynHidden.add(el); }
const $ = s => document.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- moldura / vistas / telas ---------- */
function makeView(name) {
  const el = gen(h('div', 'app-view'));
  el.dataset.view = name;
  const wrap = h('div', 'app-screens');
  el.appendChild(wrap);
  mainEl.appendChild(el);
  const view = {name, el, wrap, screens: {}, current: null, subnav: null, subnavMap: {}};
  views[name] = view;
  return view;
}
function makeScreen(view, id, title) {
  const el = gen(h('div', 'app-screen'));
  el.dataset.screen = id;
  const body = h('div', 'app-screen-body');
  el.appendChild(body);
  view.wrap.appendChild(el);
  const scr = {id, title, el, body, view};
  view.screens[id] = scr;
  return scr;
}
function setTitle(t) { if (titleEl) titleEl.textContent = t; }
function showScreen(view, id) {
  const scr = view.screens[id];
  if (!scr) return;
  Object.values(view.screens).forEach(s => s.el.classList.toggle('active', s === scr));
  view.current = id;
  Object.entries(view.subnavMap).forEach(([sid, btn]) => {
    if (sid === id) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  if (views[currentView] === view) setTitle(scr.title || LABELS[view.name]);
}
function showView(name) {
  currentView = name;
  ORDER.forEach(n => views[n].el.classList.toggle('active', n === name));
  $$('.app-tabbar button').forEach(b => {
    if (b.dataset.screenTarget === name) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  const v = views[name];
  const scr = v.screens[v.current] || Object.values(v.screens)[0];
  if (scr) setTitle(scr.title || LABELS[name]);
  closeSheets();
}
function makeSubnav(view, items) {
  const nav = gen(h('div', 'app-subnav'));
  items.forEach(([screenId, label]) => {
    const b = h('button', '', label);
    b.type = 'button';
    b.addEventListener('click', () => showScreen(view, screenId));
    nav.appendChild(b);
    view.subnavMap[screenId] = b;
  });
  view.el.insertBefore(nav, view.wrap);
  view.subnav = nav;
}
function makeBackbar(screen, view, title, backScreen) {
  const bar = gen(h('div', 'app-backbar'));
  const b = h('button', '', '‹ Guia');
  b.type = 'button';
  b.addEventListener('click', () => showScreen(view, backScreen));
  bar.append(b, h('span', 'bb-title', title));
  screen.el.insertBefore(bar, screen.body);
  return bar;
}
/* ---------- pager generico (paginas = elementos, ou controlador) ---------- */
function makePager(screen, spec) {
  const bar = gen(h('div', 'app-pager'));
  const prev = h('button', '', '‹'); prev.type = 'button'; prev.setAttribute('aria-label', 'Anterior');
  const next = h('button', '', '›'); next.type = 'button'; next.setAttribute('aria-label', 'Próximo');
  const count = h('span', 'pg-count');
  bar.append(prev, count, next);
  screen.el.appendChild(bar);
  let i = 0;
  function normalize(p) {
    if (Array.isArray(p)) return {count: () => p.length, show: j => p.forEach((el, k) => { el.hidden = j !== k; })};
    return p;
  }
  let ctl = normalize(spec);
  function go(n) {
    const total = ctl.count();
    i = Math.max(0, Math.min(Math.max(total - 1, 0), n));
    ctl.show(i);
    count.textContent = total > 1 ? (i + 1) + ' de ' + total : '';
    prev.disabled = i === 0;
    next.disabled = i >= total - 1;
    bar.style.display = total > 1 ? '' : 'none';
  }
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));
  go(0);
  return {go, idx: () => i, setPages(p) { ctl = normalize(p); go(0); }, bar};
}
function wrapPg(parent, nodes) {
  const pg = gen(h('div', 'app-pg'));
  parent.appendChild(pg);
  nodes.forEach(n => move(n, pg));
  return pg;
}
/* ---------- gavetas (ajuda "?" e painel ao vivo) ---------- */
function syncBackdrop() {
  if (!backdrop) return;
  const tipOpen = $$('.tip').some(t => !t.hidden);
  const liveOpen = !!document.querySelector('aside.live.live-open');
  const open = active && (tipOpen || liveOpen);
  backdrop.hidden = !open;
  document.body.classList.toggle('sheet-open', open);
}
function closeLive() {
  const aside = document.querySelector('aside.live');
  if (aside && aside.classList.contains('live-open')) {
    aside.classList.remove('live-open');
    const det = aside.querySelector('details');
    if (det) det.open = false;
  }
}
function closeSheets() { if (window.closeHelp) window.closeHelp(); closeLive(); syncBackdrop(); }
function wireLiveSheet() {
  const aside = document.querySelector('aside.live');
  if (!aside) return;
  const det = aside.querySelector('details');
  const summary = aside.querySelector('summary');
  if (!det || !summary) return;
  summary.addEventListener('click', e => {
    if (!active) return;
    e.preventDefault();
    if (aside.classList.contains('live-open')) closeLive();
    else { if (window.closeHelp) window.closeHelp(); det.open = true; aside.classList.add('live-open'); }
    syncBackdrop();
  });
}
/* ---------- steppers: trilho de nos + subpaginas do painel ativo ---------- */
function enhanceStepper(section, subpage) {
  const stepper = section.querySelector('.stepper');
  if (!stepper) return;
  const nodes = $$(':scope > .mobile-node', stepper);
  const panels = $$(':scope > [role=tabpanel]', stepper);
  const rail = gen(h('div', 'app-nodes'));
  const wrap = gen(h('div', 'app-panels'));
  stepper.append(rail, wrap);
  nodes.forEach(n => move(n, rail));
  panels.forEach(p => move(p, wrap));
  if (!subpage) return;
  const bar = gen(h('div', 'app-subpager'));
  const prev = h('button', '', '‹'); prev.type = 'button'; prev.setAttribute('aria-label', 'Parte anterior');
  const next = h('button', '', '›'); next.type = 'button'; next.setAttribute('aria-label', 'Próxima parte');
  const label = h('span', 'sp-label');
  bar.append(prev, label, next);
  stepper.appendChild(bar);
  let sub = 0;
  function parts(panel) {
    const dg = panel.querySelector('.detail-grid');
    if (!dg || dg.children.length < 2) return null;
    return [dg.children[0], dg.children[1]];
  }
  function partName(el) {
    const hd = el.querySelector('h4,h3');
    return hd ? hd.textContent.trim() : 'Parte';
  }
  function sync(reset) {
    const panel = panels.find(p => !p.hidden) || panels[0];
    const pp = parts(panel);
    if (!pp) { bar.style.display = 'none'; return; }
    if (reset) sub = 0;
    sub = Math.max(0, Math.min(1, sub));
    pp.forEach((el, k) => dynHide(el, k !== sub));
    label.textContent = partName(pp[sub]) + ' · ' + (sub + 1) + ' de 2';
    prev.disabled = sub === 0;
    next.disabled = sub === 1;
    bar.style.display = '';
  }
  prev.addEventListener('click', () => { sub--; sync(false); });
  next.addEventListener('click', () => { sub++; sync(false); });
  panels.forEach(p => observe(p, () => sync(true), {attributes: true, attributeFilter: ['hidden']}));
  sync(true);
}

/* ================= CONSTRUCAO (BPM) ================= */
function build() {
  built = true;
  mainEl = document.querySelector('main');
  /* moldura: filhas diretas do body, fixas, sem ancestral transformado */
  topbar = gen(h('div', 'app-topbar'));
  topbar.innerHTML = '<span class="tb-brand">' + BRAND + '</span>';
  titleEl = h('span', 'tb-title', LABELS.inicio);
  topbar.appendChild(titleEl);
  document.body.appendChild(topbar);
  tabbar = gen(h('nav', 'app-tabbar'));
  tabbar.setAttribute('aria-label', 'Navegação principal');
  ORDER.forEach(name => {
    const b = h('button', '', ICONS[name] + '<span>' + LABELS[name] + '</span>');
    b.type = 'button';
    b.dataset.screenTarget = name;
    b.addEventListener('click', () => showView(name));
    tabbar.appendChild(b);
  });
  document.body.appendChild(tabbar);
  backdrop = gen(h('div', 'sheet-backdrop'));
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.addEventListener('click', closeSheets);
  document.body.appendChild(backdrop);
  $$('.tip').forEach(tip => observe(tip, syncBackdrop, {attributes: true, attributeFilter: ['hidden']}));

  const vInicio = makeView('inicio'), vMetodo = makeView('metodo'), vGuia = makeView('guia'), vSobre = makeView('sobre');
  const ferramenta = $('#ferramenta'), output = $('#diagnostico-resultado'), form = $('#diagnostico-form');
  const toolLayout = ferramenta.querySelector('.tool-layout'), invitation = $('#result-invitation');

  /* ----- Inicio: capa / assistente / resultado ----- */
  const capa = makeScreen(vInicio, 'capa', 'Início');
  capa.body.classList.add('app-capa', 'app-padded');
  move(document.querySelector('body > header'), capa.body);
  const toolHead = gen(h('div', 'tool-head'));
  capa.body.appendChild(toolHead);
  ['.section-label', 'h2', 'p'].forEach(sel => { const n = ferramenta.querySelector(':scope > ' + sel); if (n) move(n, toolHead); });
  const cta = gen(h('div', 'app-cta'));
  const ctaBtn = h('button', 'cta-primary', 'Começar o diagnóstico');
  ctaBtn.type = 'button';
  ctaBtn.addEventListener('click', () => showScreen(vInicio, 'assistente'));
  cta.appendChild(ctaBtn);
  capa.body.appendChild(cta);

  const assist = makeScreen(vInicio, 'assistente', 'Diagnóstico');
  move(ferramenta, assist.body);
  addClass(ferramenta, 'tool-screen-pad');
  wireLiveSheet();

  const res = makeScreen(vInicio, 'resultado', 'Seu retrato');
  const deck = gen(h('div', 'app-deck'));
  res.body.appendChild(deck);
  move(output, deck);
  move(invitation, deck);
  addClass(invitation, 'app-pg');
  const privNote = ferramenta.querySelector(':scope > p.privacy');
  if (privNote) invitation.appendChild(privNote);
  let resPager = null;
  function unwrapResult() {
    $$(':scope > .app-pg', output).forEach(pg => {
      [...pg.childNodes].forEach(n => output.appendChild(n));
      pg.remove();
    });
  }
  cleanups.push(unwrapResult);
  function buildResultPages() {
    unwrapResult();
    const kids = [...output.children];
    let pages;
    if (kids.some(el => el.classList.contains('result-stage'))) {
      /* resultado em etapas guiadas: uma pagina por etapa; cabecalho/nav vao com a etapa vizinha */
      const stray = kids.find(el => el.classList.contains('lead-extra'));
      const lastStage = [...kids].reverse().find(el => el.classList.contains('result-stage'));
      if (stray && lastStage) lastStage.appendChild(stray);
      pages = [];
      let cur = null; const pending = [];
      kids.forEach(el => {
        if (el.classList.contains('result-stage')) {
          cur = h('div', 'app-pg'); output.appendChild(cur); pages.push(cur);
          pending.forEach(n => cur.appendChild(n)); pending.length = 0;
          cur.appendChild(el);
          const extra = el.querySelector(':scope > .lead-extra');
          if (extra) { const pg2 = h('div', 'app-pg'); output.appendChild(pg2); pages.push(pg2); pg2.appendChild(extra); cur = pg2; }
        } else if (cur) cur.appendChild(el);
        else pending.push(el);
      });
      if (pending.length && pages.length) pending.forEach(n => pages[pages.length - 1].appendChild(n));
    } else {
      const groups = [];
      let cur = null;
      kids.forEach(el => {
        if (el.classList.contains('buttons')) { if (cur) cur.push(el); return; }
        if (!cur || el.classList.contains('priority') || el.tagName === 'H3') { cur = []; groups.push(cur); }
        cur.push(el);
      });
      pages = groups.map(g => {
        const pg = h('div', 'app-pg');
        output.appendChild(pg);
        g.forEach(n => pg.appendChild(n));
        return pg;
      });
    }
    pages.push(invitation);
    if (!resPager) resPager = makePager(res, pages);
    else resPager.setPages(pages);
  }
  function syncTool() {
    if (!form.hidden) showScreen(vInicio, 'assistente');
    else if (!output.hidden) { buildResultPages(); showScreen(vInicio, 'resultado'); }
  }
  [output, form, toolLayout].forEach(el => observe(el, syncTool, {attributes: true, attributeFilter: ['hidden']}));
  observe(output, () => {
    const kids = [...output.children].filter(k => !k.hidden);
    if (kids.length && kids.every(k => k.classList.contains('app-pg'))) return;
    if (!output.hidden) buildResultPages();
  }, {childList: true});

  /* ----- Metodo: ciclo / roteiro ----- */
  makeSubnav(vMetodo, [['ciclo', 'Ciclo BPM'], ['diagnostico', 'Roteiro']]);
  const sCiclo = makeScreen(vMetodo, 'ciclo', 'O ciclo BPM');
  const secCiclo = $('#ciclo');
  move(secCiclo, sCiclo.body);
  const cicloPg = wrapPg(secCiclo, [secCiclo.querySelector('.stepper'), secCiclo.querySelector('.cycle-return')].filter(Boolean));
  makePager(sCiclo, [secCiclo.querySelector('.section-head'), cicloPg]);
  enhanceStepper(secCiclo, true);

  const sDiag = makeScreen(vMetodo, 'diagnostico', 'Roteiro de leitura');
  const secDiag = $('#diagnostico');
  move(secDiag, sDiag.body);
  const acc = secDiag.querySelector('.accordion');
  const dPages = $$('details', acc).map(d => wrapPg(acc, [d]));
  const tlPg = wrapPg(secDiag, [secDiag.querySelector('.timeline')]);
  const endPg = wrapPg(secDiag, [secDiag.querySelector('.callout'), secDiag.querySelector(':scope > a')].filter(Boolean));
  makePager(sDiag, [secDiag.querySelector('.section-head'), ...dPages, tlPg, endPg]);
  dPages.forEach(pg => {
    const d = pg.querySelector('details');
    if (d) observe(pg, () => setOpen(d, !pg.hidden), {attributes: true, attributeFilter: ['hidden']});
  });

  /* ----- Guia: indice + secoes ----- */
  const sIndex = makeScreen(vGuia, 'indice', 'Guia');
  sIndex.body.classList.add('app-padded');
  const idxHead = gen(h('div', 'app-index-head', '<span class="eyebrow">Guia</span><h2>O que você quer consultar?</h2>'));
  const idx = gen(h('div', 'app-index'));
  const idxList = gen(h('div', 'app-index-list'));
  idx.appendChild(idxList);
  sIndex.body.append(idxHead, idx);
  [['ficha', 'Ficha de processo / POP'], ['exemplo', 'As-Is → To-Be'], ['glossario', 'Glossário']].forEach(([secId, label]) => {
    const sec = document.getElementById(secId);
    let desc = sec.querySelector('.section-head p')?.textContent.trim() || '';
    if (desc.length > 110) desc = desc.slice(0, 110).replace(/\s+\S*$/, '') + '…';
    const b = h('button', '', '<strong>' + label + '</strong><span>' + desc.slice(0, 110) + '</span>');
    b.type = 'button';
    b.addEventListener('click', () => showScreen(vGuia, secId));
    idxList.appendChild(b);
  });

  /* ficha: abas viram conjuntos de paginas */
  const sFicha = makeScreen(vGuia, 'ficha', 'Ficha e POP');
  const secFicha = $('#ficha');
  move(secFicha, sFicha.body);
  makeBackbar(sFicha, vGuia, secFicha.querySelector('h2').textContent.trim(), 'indice');
  const fichaTabs = secFicha.querySelector('.tabs');
  const fPanels = $$(':scope > [role=tabpanel]', fichaTabs);
  const doc = secFicha.querySelector('.document');
  const rows = $$('.document-row', doc);
  const fichaHead = secFicha.querySelector('.section-head');
  const pages0 = [wrapPg(fPanels[0], [fichaHead]), ...rows.map(r => wrapPg(fPanels[0], [r]))];
  setH(doc, true);
  const p1 = fPanels[1];
  const pages1 = [wrapPg(p1, [p1.querySelector('h3'), p1.querySelector('.timeline')].filter(Boolean)),
                  wrapPg(p1, [p1.querySelector('.callout')].filter(Boolean))];
  const pages2 = [wrapPg(fPanels[2], [...fPanels[2].children])];
  const fichaPager = makePager(sFicha, pages0);
  const fichaSets = [pages0, pages1, pages2];
  $$(':scope > .tablist button', fichaTabs).forEach((b, i) =>
    observe(b, () => { if (b.getAttribute('aria-selected') === 'true') fichaPager.setPages(fichaSets[i]); },
      {attributes: true, attributeFilter: ['aria-selected']}));

  /* exemplo: comparador vira sequencia de cartoes */
  const sEx = makeScreen(vGuia, 'exemplo', 'As-Is → To-Be');
  const secEx = $('#exemplo');
  move(secEx, sEx.body);
  makeBackbar(sEx, vGuia, secEx.querySelector('h2').textContent.trim(), 'indice');
  const comp = secEx.querySelector('.comparator');
  const exPages = [secEx.querySelector('.section-head')];
  [0, 1].forEach(pi => {
    const panel = document.getElementById('compare-panel-' + pi);
    const h3 = panel.querySelector('h3');
    const ol = panel.querySelector('.timeline');
    const lis = [...ol.children];
    const half = Math.ceil(lis.length / 2);
    const ol2 = gen(h('ol', 'timeline'));
    ol2.setAttribute('start', String(half + 1));
    lis.slice(half).forEach(li => move(li, ol2));
    exPages.push(wrapPg(secEx, [h3, ol].filter(Boolean)));
    exPages.push(wrapPg(secEx, [ol2]));
    const art = secEx.querySelectorAll('.compact-grid .compact')[pi];
    if (art) exPages.push(wrapPg(secEx, [art]));
  });
  setH(comp, true);
  setH(secEx.querySelector('.compact-grid'), true);
  makePager(sEx, exPages);

  /* glossario: um termo por cartao */
  const sGloss = makeScreen(vGuia, 'glossario', 'Glossário');
  const secGloss = $('#glossario');
  move(secGloss, sGloss.body);
  makeBackbar(sGloss, vGuia, secGloss.querySelector('h2').textContent.trim(), 'indice');
  setH(secGloss.querySelector('.section-head'), true);
  const glossTabs = secGloss.querySelector('.tabs');
  const gPanels = $$(':scope > [role=tabpanel]', glossTabs);
  const gTerms = gPanels.map(p => $$('.gloss-grid > div', p));
  let gActive = 0;
  const glossPager = makePager(sGloss, {count: () => gTerms[gActive].length, show: i => {
    gTerms[gActive].forEach((t, k) => dynHide(t, k !== i));
  }});
  $$(':scope > .tablist button', glossTabs).forEach((b, i) =>
    observe(b, () => {
      if (b.getAttribute('aria-selected') === 'true' && gActive !== i) { gActive = i; glossPager.go(0); }
    }, {attributes: true, attributeFilter: ['aria-selected']}));

  /* ----- Sobre: duvidas (uma pergunta por tela) / autor ----- */
  makeSubnav(vSobre, [['faq', 'Dúvidas'], ['autor', 'Autor']]);
  const sFaq = makeScreen(vSobre, 'faq', 'Dúvidas');
  const secFaq = $('#faq');
  move(secFaq, sFaq.body);
  const faqHead = secFaq.querySelector(':scope > div');
  const faqPages = [wrapPg(secFaq, [faqHead.querySelector('.callout')])];
  const faqItems = secFaq.querySelector('.faq-items');
  $$('details', faqItems).forEach(d => faqPages.push(wrapPg(faqItems, [d])));
  makePager(sFaq, faqPages);
  faqPages.forEach(pg => {
    const d = pg.querySelector('details');
    if (!d) return;
    observe(pg, () => setOpen(d, !pg.hidden), {attributes: true, attributeFilter: ['hidden']});
  });

  const sAutor = makeScreen(vSobre, 'autor', 'Autor');
  move($('#autor'), sAutor.body);
  move(document.querySelector('body > footer'), sAutor.body);

  /* rotas de ancoras internas */
  const routes = {
    conteudo: () => showView('inicio'),
    ferramenta: () => { showView('inicio'); syncTool(); },
    ciclo: () => { showView('metodo'); showScreen(vMetodo, 'ciclo'); },
    diagnostico: () => { showView('metodo'); showScreen(vMetodo, 'diagnostico'); },
    ficha: () => { showView('guia'); showScreen(vGuia, 'ficha'); },
    exemplo: () => { showView('guia'); showScreen(vGuia, 'exemplo'); },
    glossario: () => { showView('guia'); showScreen(vGuia, 'glossario'); },
    faq: () => { showView('sobre'); showScreen(vSobre, 'faq'); },
    autor: () => { showView('sobre'); showScreen(vSobre, 'autor'); }
  };
  document.addEventListener('click', e => {
    if (!active) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const r = routes[a.hash.slice(1)];
    if (r) { e.preventDefault(); r(); }
  });

  showView('inicio');
  showScreen(vInicio, 'capa');
  showScreen(vMetodo, 'ciclo');
  showScreen(vGuia, 'indice');
  showScreen(vSobre, 'faq');
}

/* ================= ATIVACAO / RESTAURO ================= */
function activate() {
  if (active) return;
  if (!built) build();
  active = true;
  document.documentElement.classList.add('app');
  showView(currentView);
  syncBackdrop();
}
function deactivate() {
  if (!active) return;
  active = false;
  closeSheets();
  document.documentElement.classList.remove('app');
  document.body.classList.remove('sheet-open');
  cleanups.forEach(fn => fn());
  dynHidden.forEach(el => { el.hidden = false; });
  dynHidden.clear();
  for (let i = tweaks.length - 1; i >= 0; i--) { const t = tweaks[i]; t.el[t.prop] = t.val; }
  tweaks.length = 0;
  classAdds.forEach(([el, cls]) => el.classList.remove(cls));
  classAdds.length = 0;
  for (let i = moves.length - 1; i >= 0; i--) {
    const m = moves[i];
    if (!m.parent) { m.node.remove(); continue; }
    if (m.next && m.next.parentNode === m.parent) m.parent.insertBefore(m.node, m.next);
    else m.parent.appendChild(m.node);
  }
  moves.length = 0;
  observers.forEach(o => o.disconnect());
  observers.length = 0;
  gens.forEach(e => e.remove());
  gens.length = 0;
  cleanups.length = 0;
  built = false;
  window.dispatchEvent(new Event('resize'));
}
mq.addEventListener('change', e => { if (e.matches) activate(); else deactivate(); });
if (mq.matches) activate();
