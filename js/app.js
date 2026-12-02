/* Johnny Depps Oficial — catálogo, filtros, modal e links de WhatsApp */
(() => {
  'use strict';

  // ---------- Contatos (constantes únicas) ----------
  const WHATSAPP = '5511976548711';
  const INSTAGRAM = 'https://www.instagram.com/johnnydepssoficial/';
  const MSG_GERAL = 'Olá Johnny! Vi seu site e quero saber mais sobre os perfumes.';

  // ---------- Categorias (ordem de exibição) ----------
  const CATEGORIAS = [
    { id: 'masculino', titulo: 'Perfumes masculinos', chip: 'Masculino' },
    { id: 'feminino', titulo: 'Perfumes femininos', chip: 'Feminino' },
    { id: 'unissex', titulo: 'Perfumes unissex', chip: 'Unissex' },
    { id: 'corpo', titulo: 'Corpo · body splash e loções', chip: 'Corpo' },
    { id: 'skincare', titulo: 'Skincare', chip: 'Skincare' },
    { id: 'kits', titulo: 'Kits & presentes', chip: 'Kits' },
  ];
  const GENERO = { masculino: 'Masculino', feminino: 'Feminino', unissex: 'Unissex' };
  const ROMANO = ['I', 'II', 'III'];
  const CAMADAS = [['topo', 'Topo'], ['coracao', 'Coração'], ['fundo', 'Fundo']];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const pad = (n) => String(n).padStart(2, '0');

  const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const waProduto = (p) => waLink(`Olá Johnny! Tenho interesse no ${[p.marca, p.nome].filter(Boolean).join(' ')}${p.volume ? ` (${p.volume})` : ''}.`);
  const alt = (p) => [p.tipo === 'perfume' ? 'Perfume' : 'Produto', p.marca, p.nome].filter(Boolean).join(' ');

  // ---------- Links fixos ----------
  $$('[data-instagram]').forEach((a) => (a.href = INSTAGRAM));
  $$('[data-wa-geral]').forEach((a) => (a.href = waLink(MSG_GERAL)));
  const year = $('[data-year]'); if (year) year.textContent = new Date().getFullYear();

  const fab = $('.wa-fab');
  setTimeout(() => fab && fab.classList.add('tip-off'), 5000);

  // ---------- Estado ----------
  let produtos = [];
  let filtro = 'todos';
  let busca = '';
  let pagina = 1;
  const POR_PAGINA = 24; // divisível por 2, 3 e 4 colunas
  // Abaixo de 1024px o catálogo é 1 coluna empilhada e usa "Ver mais" no lugar
  // do paginador numerado. Mesmo ponto de corte do CSS (--bp-desktop).
  const mqCompacto = matchMedia('(max-width: 1023.98px)');

  const chipsEl = $('[data-chips]');
  const catEl = $('[data-catalogo]');
  const countEl = $('[data-count]');
  const emptyEl = $('[data-empty]');
  const searchEl = $('[data-search]');
  const pagerEl = $('[data-pager]');

  // ---------- Card ----------
  function card(p, eager = false) {
    const img = p.imagens[0];
    const sub = [p.subtipo, p.volume].filter(Boolean).join(' · ');
    return `
      <article class="card">
        <button class="card__plate" type="button" data-open="${esc(p.id)}" aria-label="Ver detalhes de ${esc(p.marca)} ${esc(p.nome)}">
          <img src="${esc(img.thumb)}" srcset="${esc(img.thumb)} ${img.tw}w, ${esc(img.src)} ${img.w}w"
               sizes="(min-width:1024px) 280px, (min-width:600px) 31vw, 46vw"
               width="${img.tw}" height="${img.th}" alt="${esc(alt(p))}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
          <span class="card__tag">${esc(GENERO[p.genero] || p.genero)}</span>
          ${p.imagens.length > 1 ? `<span class="card__fotos">${p.imagens.length} fotos</span>` : ''}
        </button>
        <p class="card__brand">${esc(p.marca)}</p>
        <h3 class="card__name"><button type="button" data-open="${esc(p.id)}">${esc(p.nome)}</button></h3>
        ${sub ? `<p class="card__meta">${esc(sub)}</p>` : ''}
        <a class="text-link" href="${waProduto(p)}" target="_blank" rel="noopener" aria-label="Quero esse: ${esc(p.marca)} ${esc(p.nome)} — abrir WhatsApp">Quero esse <span aria-hidden="true">+</span></a>
      </article>`;
  }

  // ---------- Banner de destaques (desktop) ----------
  const bannerSecEl = $('[data-banner-section]');
  const bannerEl = $('[data-banner]');

  function bannerItem(p, copia = false) {
    const img = p.imagens[0];
    // A segunda cópia existe só para o loop visual não ter emenda: ela é escondida
    // do leitor de tela e tirada da navegação por teclado para não repetir tudo
    const oculto = copia ? ' aria-hidden="true" tabindex="-1"' : '';
    return `
      <button class="banner__item" type="button" data-open="${esc(p.id)}"${oculto} aria-label="Ver detalhes de ${esc(p.marca)} ${esc(p.nome)}">
        <span class="banner__plate">
          <img src="${esc(img.thumb)}" width="${img.tw}" height="${img.th}" alt="" loading="lazy" decoding="async">
        </span>
        <span class="banner__info">
          <span class="banner__brand">${esc(p.marca)}</span>
          <span class="banner__name">${esc(p.nome)}</span>
        </span>
      </button>`;
  }

  function renderBanner(dest) {
    if (!bannerSecEl || !bannerEl) return;
    if (!dest.length || mqCompacto.matches) { bannerSecEl.hidden = true; bannerEl.innerHTML = ''; return; }
    // O trilho roda em loop: a lista é duplicada e a animação desloca exatamente
    // -50%, então quando a 1ª cópia sai da tela a 2ª já está na posição idêntica
    bannerEl.innerHTML = dest.map((p) => bannerItem(p)).join('') + dest.map((p) => bannerItem(p, true)).join('');
    bannerEl.style.setProperty('--banner-n', dest.length);
    bannerSecEl.hidden = false;
  }

  // ---------- Filtros ----------
  // Unissex serve para os dois: aparece também nos filtros Masculino e Feminino
  // "Perfumes" junta masculinos, femininos e unissex; corpo, skincare e kits ficam fora
  // "Brand Collection" é filtro por marca, não por categoria: reúne os 24 itens
  // independente de serem femininos ou unissex
  const MARCA_BC = 'Brand Collection';
  const PERFUMES = ['masculino', 'feminino', 'unissex'];
  const naCategoria = (p, cat) => (cat === 'brand-collection' ? p.marca === MARCA_BC
    : p.categoria === cat
    || (cat === 'perfumes' && PERFUMES.includes(p.categoria))
    || (p.categoria === 'unissex' && (cat === 'masculino' || cat === 'feminino')));
  function contar(cat) { return produtos.filter((p) => naCategoria(p, cat)).length; }

  function renderChips() {
    const cats = CATEGORIAS.filter((c) => contar(c.id) > 0); // Unissex só aparece se existir item
    const nBC = contar('brand-collection');
    chipsEl.innerHTML = [`<button class="chip" type="button" data-filter="todos" aria-pressed="${filtro === 'todos'}">Todos<span class="chip__n">${pad(produtos.length)}</span></button>`,
      `<button class="chip" type="button" data-filter="perfumes" aria-pressed="${filtro === 'perfumes'}">Perfumes<span class="chip__n">${pad(contar('perfumes'))}</span></button>`,
      // logo após "Perfumes": no celular os chips rolam de lado, então este precisa
      // nascer perto do início para ser alcançável sem arrastar
      nBC ? `<button class="chip" type="button" data-filter="brand-collection" aria-pressed="${filtro === 'brand-collection'}">Brand Collection<span class="chip__n">${pad(nBC)}</span></button>` : '']
      .filter(Boolean)
      .concat(cats.map((c) => `<button class="chip" type="button" data-filter="${c.id}" aria-pressed="${filtro === c.id}">${c.chip}<span class="chip__n">${pad(contar(c.id))}</span></button>`))
      .join('');
  }

  function visiveis() {
    const q = norm(busca.trim());
    return produtos.filter((p) =>
      (filtro === 'todos' || naCategoria(p, filtro)) &&
      (!q || norm(`${p.marca} ${p.nome} ${p.subtipo || ''} ${p.familia_olfativa || ''}`).includes(q)));
  }

  function renderCatalogo() {
    // ordem do catálogo: por categoria, depois a ordem do JSON; cada página mostra POR_PAGINA itens
    const ordenados = CATEGORIAS.flatMap((c) => visiveis().filter((p) => p.categoria === c.id));
    const paginas = Math.max(1, Math.ceil(ordenados.length / POR_PAGINA));
    pagina = Math.min(Math.max(1, pagina), paginas);
    // No celular a lista é empilhada em 1 coluna: paginar por números faria o usuário
    // rolar até o fim para descobrir que existe página 2 (era onde o Asad Zanzibar sumia).
    // Então acumulamos as páginas e trocamos o paginador por um botão "Ver mais".
    const acumula = mqCompacto.matches;
    const lista = acumula
      ? ordenados.slice(0, pagina * POR_PAGINA)
      : ordenados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
    const grupos = CATEGORIAS.map((c, i) => ({ ...c, i, total: ordenados.filter((p) => p.categoria === c.id).length, itens: lista.filter((p) => p.categoria === c.id) })).filter((g) => g.itens.length);
    catEl.innerHTML = grupos.map((g) => `
      <section class="group" data-cat="${g.id}" aria-labelledby="g-${g.id}">
        <header class="group__head">
          <span class="group__num">${pad(g.i + 1)}</span>
          <h3 class="group__title" id="g-${g.id}">${g.titulo}</h3>
          <span class="group__n">${g.total} ${g.total === 1 ? 'item' : 'itens'}</span>
        </header>
        <div class="grid">${g.itens.map((p) => card(p)).join('')}</div>
      </section>`).join('');
    emptyEl.hidden = ordenados.length > 0;
    const mostrando = acumula ? `${lista.length} de ${ordenados.length}` : `${ordenados.length}`;
    countEl.textContent = ordenados.length
      ? (acumula
        ? `${mostrando} ${ordenados.length === 1 ? 'produto' : 'produtos'}${busca ? ` para “${busca.trim()}”` : ''}`
        : `${ordenados.length} ${ordenados.length === 1 ? 'produto' : 'produtos'}${busca ? ` para “${busca.trim()}”` : ''}${paginas > 1 ? ` · página ${pagina} de ${paginas}` : ''}`)
      : '';
    const btn = (n, txt, attrs) => `<button class="pager__btn" type="button" data-page="${n}" ${attrs}>${txt}</button>`;
    if (acumula) {
      const restam = ordenados.length - lista.length;
      pagerEl.innerHTML = restam > 0
        ? `<button class="pager__mais" type="button" data-page="${pagina + 1}" aria-label="Ver mais ${Math.min(restam, POR_PAGINA)} produtos">Ver mais produtos<span class="pager__restam">+${restam}</span></button>`
        : '';
    } else {
      pagerEl.innerHTML = paginas > 1 ? [
        pagina > 1 ? btn(pagina - 1, '← Anterior', 'aria-label="Página anterior"') : '',
        ...Array.from({ length: paginas }, (_, i) => btn(i + 1, pad(i + 1), `aria-label="Página ${i + 1}"${i + 1 === pagina ? ' aria-current="page"' : ''}`)),
        pagina < paginas ? btn(pagina + 1, 'Próxima →', 'aria-label="Próxima página"') : '',
      ].join('') : '';
    }
  }

  pagerEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-page]'); if (!b) return;
    const mais = b.classList.contains('pager__mais');
    pagina = Number(b.dataset.page);
    renderCatalogo();
    // "Ver mais" acrescenta itens abaixo: jogar o usuário de volta ao topo do
    // catálogo faria ele perder o ponto onde estava. Só o paginador numerado rola.
    if (!mais) $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  });

  // Girar o celular ou redimensionar a janela troca entre "Ver mais" e paginador
  mqCompacto.addEventListener('change', () => { if (produtos.length) renderCatalogo(); });

  chipsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    filtro = b.dataset.filter;
    pagina = 1;
    $$('[data-filter]', chipsEl).forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    renderCatalogo();
    const top = $('#catalogo').getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .6) $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  });

  let t;
  searchEl.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => { busca = searchEl.value; pagina = 1; renderCatalogo(); }, 120);
  });

  // ---------- Modal ----------
  const modal = $('[data-modal]');
  const panel = $('.modal__panel', modal);
  const body = $('[data-modal-body]', modal);
  let ultimoFoco = null;

  function detalhe(p) {
    const imgs = p.imagens.map((im, i) => `
      <div class="gallery__slide"><img src="${esc(im.src)}" width="${im.w}" height="${im.h}" alt="${esc(alt(p))}${p.imagens.length > 1 ? ` — foto ${i + 1}` : ''}" ${i ? 'loading="lazy"' : ''}></div>`).join('');
    const dots = p.imagens.length > 1 ? `<div class="gallery__dots">${p.imagens.map((_, i) => `<button class="gallery__dot" type="button" data-dot="${i}" aria-label="Foto ${i + 1}" aria-current="${i === 0}"></button>`).join('')}</div>` : '';
    const sub = [p.subtipo, p.volume].filter(Boolean).join(' — ');
    const notas = p.notas ? `
      <div><p class="eyebrow">Notas</p>
        <ol class="notes">${CAMADAS.filter(([k]) => p.notas[k]?.length).map(([k, label], i) => `
          <li><span class="notes__idx">${ROMANO[i]}</span><span class="notes__layer">${label}</span><span class="notes__list">${p.notas[k].map(esc).join(' · ')}</span></li>`).join('')}
        </ol></div>` : '';
    const facts = [];
    if (p.familia_olfativa) facts.push(`<dt class="eyebrow">Família olfativa</dt><dd>${esc(p.familia_olfativa)}</dd>`);
    if (p.como_usar) facts.push(`<dt class="eyebrow">Como usar</dt><dd class="small">${esc(p.como_usar)}</dd>`);
    const ocasiao = p.ocasiao?.length ? `<div><p class="eyebrow">Ocasião</p><div class="tags" style="margin-top:var(--space-2)">${p.ocasiao.map((o) => `<span class="tag">${esc(o)}</span>`).join('')}</div></div>` : '';
    const comb = (p.combina_com || []).map((id) => produtos.find((x) => x.id === id)).filter(Boolean);
    const combina = comb.length ? `<div><p class="eyebrow">Combina com</p><div class="combina">${comb.map((c) => `<button class="text-link" type="button" data-open="${esc(c.id)}">${esc(c.marca)} ${esc(c.nome)} <span aria-hidden="true">→</span></button>`).join('')}</div></div>` : '';

    return `
      <div class="gallery"><div class="gallery__track" data-track>${imgs}</div>${dots}</div>
      <div class="detail">
        <div class="detail__meta"><span class="micro">${esc(p.marca)}</span><span class="rule" aria-hidden="true"></span><span class="micro">${esc(GENERO[p.genero] || '')}</span></div>
        <h2 class="detail__name" id="modal-title">${esc(p.nome)}</h2>
        ${sub ? `<p class="detail__sub">${esc(sub)}</p>` : ''}
        <p class="detail__desc">${esc(p.descricao)}</p>
        ${facts.length ? `<dl class="facts">${facts.join('')}</dl>` : ''}
        ${notas}${ocasiao}${combina}
        <a class="bar-cta" href="${waProduto(p)}" target="_blank" rel="noopener" aria-label="Pedir ${esc(p.marca)} ${esc(p.nome)} pelo WhatsApp">
          <span class="bar-cta__fill" aria-hidden="true"></span><span class="bar-cta__label">Pedir pelo WhatsApp</span><span class="bar-cta__arrow" aria-hidden="true"></span>
        </a>
        <p class="detail__note">Produto original. Valor, disponibilidade e entrega combinados no WhatsApp.</p>
      </div>`;
  }

  function abrir(id, push = true) {
    const p = produtos.find((x) => x.id === id); if (!p) return;
    if (modal.hidden) ultimoFoco = document.activeElement;
    body.innerHTML = detalhe(p);
    modal.hidden = false;
    document.body.classList.add('is-locked');
    panel.scrollTop = 0;
    panel.focus();
    if (push) history.pushState({ produto: id }, '', `#p/${id}`);
    const track = $('[data-track]', body);
    if (track) track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      $$('[data-dot]', body).forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    }, { passive: true });
  }

  function fechar(viaHistorico = false) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    body.innerHTML = '';
    if (!viaHistorico && history.state?.produto) history.back();
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus();
  }

  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) { e.preventDefault(); abrir(open.dataset.open, modal.hidden); return; }
    if (e.target.closest('[data-close]')) { fechar(); return; }
    const dot = e.target.closest('[data-dot]');
    if (dot) { const tr = $('[data-track]', body); tr.scrollTo({ left: tr.clientWidth * Number(dot.dataset.dot), behavior: 'smooth' }); }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { fechar(); return; }
    if (e.key === 'Tab') { // prende o foco no modal
      const f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', panel).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  addEventListener('hashchange', () => {
    const m = location.hash.match(/^#p\/(.+)$/);
    if (m && modal.hidden) abrir(decodeURIComponent(m[1]), false);
  });

  addEventListener('popstate', (e) => {
    const id = e.state?.produto;
    if (id) abrir(id, false); else fechar(true);
  });

  // ---------- Carga ----------
  fetch('data/produtos.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => {
      produtos = data.filter((p) => p.disponivel !== false);
      renderChips();
      const dest = produtos.filter((p) => p.destaque);
      if (dest.length) $('[data-destaques]').innerHTML = dest.map((p) => card(p)).join('');
      else $('[data-destaques-section]').hidden = true;
      renderBanner(dest);
      // trocar entre celular e desktop monta/desmonta o banner
      mqCompacto.addEventListener('change', () => renderBanner(dest));
      renderCatalogo();
      const m = location.hash.match(/^#p\/(.+)$/);
      if (m) { history.replaceState(null, '', location.pathname); abrir(decodeURIComponent(m[1])); }
    })
    .catch(() => {
      catEl.innerHTML = '<p class="small">Não foi possível carregar o catálogo agora. Fale direto comigo no WhatsApp.</p>';
    });
})();
