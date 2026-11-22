// Viewer only: reads package files and renders them. Holds no design content.
const SECTIONS = ['references', 'style', 'components', 'blocks'];
const TYPES = ['diagram', 'slide', 'document', 'graphic', 'data-figure'];
const main = document.getElementById('main');
const filter = { type: 'all', stance: 'all' };

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}

function renderNav(current) {
  document.getElementById('nav').replaceChildren(...SECTIONS.map(s => {
    const a = el('a', { href: '#' + s, textContent: s });
    if (s === current) a.setAttribute('aria-current', 'page');
    return a;
  }));
}

function coverage(refs) {
  const count = (t, s) => refs.filter(r => r.type === t && r.stance === s).length;
  const rows = TYPES.map(t => {
    const g = count(t, 'good'), b = count(t, 'bad');
    const tr = el('tr', {}, el('td', { textContent: t }), el('td', { textContent: g }), el('td', { textContent: b }));
    if (!g) tr.className = 'gap';
    return tr;
  });
  const head = el('tr', {}, ...['type', 'good', 'bad'].map(h => el('th', { textContent: h })));
  return el('table', { className: 'coverage' }, el('thead', {}, head), el('tbody', {}, ...rows));
}

function filterButtons(key, values, rerender) {
  return ['all', ...values].map(v => {
    const b = el('button', { textContent: v, onclick: () => { filter[key] = v; rerender(); } });
    b.setAttribute('aria-pressed', filter[key] === v);
    return b;
  });
}

function card(r) {
  const src = 'references/' + r.file;
  const img = el('img', { src, alt: r.note || r.id, loading: 'lazy' });
  const meta = el('div', { className: 'meta' }, el('strong', { textContent: r.stance }), ` · ${r.type}` + (r.source ? ` · ${r.source}` : ''));
  return el('figure', { className: r.stance }, el('a', { href: src, target: '_blank' }, img),
    el('figcaption', {}, el('div', { textContent: r.note || '(no note yet)' }), meta));
}

async function renderReferences() {
  let refs;
  try {
    const res = await fetch('references/references.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    refs = await res.json();
  } catch (e) {
    main.replaceChildren(el('p', { className: 'empty', textContent: `Cannot read references.json (${e.message}). Start the viewer with ./serve.sh.` }));
    return;
  }
  const draw = () => {
    const shown = refs.filter(r => (filter.type === 'all' || r.type === filter.type) && (filter.stance === 'all' || r.stance === filter.stance));
    main.replaceChildren(
      coverage(refs),
      el('div', { className: 'filters' }, ...filterButtons('type', TYPES, draw), ...filterButtons('stance', ['good', 'bad'], draw)),
      shown.length ? el('div', { className: 'grid' }, ...shown.map(card))
        : el('p', { className: 'empty', textContent: refs.length ? 'No references match this filter.' : 'No references yet.' }));
  };
  draw();
}

async function renderStyle() {
  try {
    const res = await fetch('style/style-sheet.md', { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    main.replaceChildren(el('pre', { className: 'source', textContent: await res.text() }));
  } catch (e) {
    main.replaceChildren(el('p', { className: 'empty', textContent: `Cannot read style-sheet.md (${e.message}). Start the viewer with ./serve.sh.` }));
  }
}

function route() {
  const s = SECTIONS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'references';
  renderNav(s);
  if (s === 'references') renderReferences();
  else if (s === 'style') renderStyle();
  else main.replaceChildren(el('p', { className: 'empty', textContent: `${s}: not started.` }));
}
addEventListener('hashchange', route);
route();
