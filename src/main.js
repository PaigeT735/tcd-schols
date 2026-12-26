import { SUBJECTS, SITE } from './content/index.js';
import { md, plain, inline, setMath } from './lib/md.js';

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const icons = {
  chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  collapse: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path d="m15 10-2 2 2 2"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
  link: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
};

/* ==========================================================================
   Routing: #/<subject>/<paper>/<sitting>/<anchor>
   ========================================================================== */
function parseRoute() {
  const [s, p, t, a] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const subject = SUBJECTS.find((x) => x.id === s) ?? SUBJECTS[0];
  const paper = subject.papers.find((x) => x.id === p) ?? subject.papers[0];
  const sitting = paper.sittings.find((x) => x.id === t) ?? paper.sittings[0] ?? null;
  return { subject, paper, sitting, anchor: a || null };
}
const href = (subject, paper, sitting, anchor) =>
  '#/' + [subject?.id, paper?.id, sitting?.id, anchor].filter(Boolean).map(encodeURIComponent).join('/');

/* ==========================================================================
   Shell
   ========================================================================== */
const shell = $('#shell');
const openSubjects = store.get('schols-open', { business: true, econ: true });

function renderSidebar(route) {
  $('#side-nav').innerHTML = `
    <p class="side__label">Subjects</p>
    ${SUBJECTS.map((s) => {
      const active = s === route.subject;
      const open = openSubjects[s.id] !== false;
      return `<div class="subject" data-accent="${s.accent}" data-active="${active}" data-open="${open}">
        <button class="subject__btn" type="button" data-subject="${s.id}" aria-expanded="${open}" title="${s.label}">
          <span class="subject__icon">${s.icon}</span><span>${s.label}</span><span class="subject__chev">${icons.chev}</span>
        </button>
        <div class="side__papers"><ul>
          ${s.papers.map((p) => {
            const n = p.sittings.filter((x) => x.kind === 'paper' || x.kind === 'mock').length;
            const notes = p.sittings.filter((x) => x.kind === 'notes').length;
            const count = n ? `${n} paper${n > 1 ? 's' : ''}` : notes > 1 && notes === p.sittings.length ? `${notes} sections` : p.sittings.length ? `${p.sittings.length} tab${p.sittings.length > 1 ? 's' : ''}` : 'empty';
            return `<li><a class="side__paper" href="${href(s, p, p.sittings[0])}" ${active && p === route.paper ? 'aria-current="page"' : ''}>${p.label}<span class="side__paper-count">${count}</span></a></li>`;
          }).join('')}
        </ul></div>
      </div>`;
    }).join('')}`;
}

function renderTop(route) {
  const { subject, paper, sitting } = route;
  document.documentElement.dataset.accent = subject.accent;
  $('#crumb').innerHTML = `<span class="crumb__subject">${subject.label}</span><span class="crumb__sep"></span>`;
  $('#paper-tabs').innerHTML = subject.papers
    .map((p) => `<a class="tab" href="${href(subject, p, p.sittings[0])}" ${p === paper ? 'aria-current="page"' : ''}>${p.label}</a>`)
    .join('');
  const sub = $('#subtabs');
  sub.hidden = !paper.sittings.length;
  sub.innerHTML = paper.sittings
    .map((t) => `<a class="subtab" href="${href(subject, paper, t)}" ${t === sitting ? 'aria-current="page"' : ''}>${t.num ? `<span class="subtab__num">${t.num}</span>` : ''}${t.label}</a>`)
    .join('');
  $('[aria-current="page"]', sub)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const chap = $('#chaptertabs');
  const subpages = !!sitting?.subpages;
  chap.hidden = !subpages;
  if (subpages) {
    const cur = chapterOf(sitting, route.anchor);
    chap.innerHTML = sitting.sections
      .map((s, i) => `<a class="subtab" href="${href(subject, paper, sitting, s.id)}" ${s === cur ? 'aria-current="page"' : ''}>${chapNum(sitting, s, i) ? `<span class="subtab__num">${chapNum(sitting, s, i)}</span>` : ''}${inline(s.short ?? s.title)}</a>`)
      .join('');
    const a = $('[aria-current="page"]', chap);
    if (a) chap.scrollLeft = a.offsetLeft - (chap.clientWidth - a.offsetWidth) / 2;
  } else chap.innerHTML = '';
  document.documentElement.style.setProperty('--top-h', (paper.sittings.length ? 104 : 56) + (subpages ? 48 : 0) + 'px');
}

/* ==========================================================================
   Page renderers
   ========================================================================== */
function hero(route, extra = '') {
  const { subject, paper, sitting } = route;
  const crumbs = [subject.label, paper.label, sitting?.label].filter(Boolean).join(' · ');
  return `<header class="hero">
    <p class="eyebrow">${inline(crumbs)}</p>
    <h1>${inline(sitting?.title ?? paper.title)}</h1>
    ${sitting?.summary || (!sitting && paper.summary) ? `<div class="hero__summary md">${md(sitting?.summary ?? paper.summary)}</div>` : ''}
    ${sitting?.meta?.length ? `<p class="hero__meta">${sitting.meta.map(([k, v]) => `<span>${inline(k)}: <strong>${inline(v)}</strong></span>`).join('')}</p>` : ''}
    ${extra}
  </header>`;
}

const contents = (items, label = 'On this page') =>
  `<nav class="contents"><span class="contents__label">${label}:</span>${items
    .map(([href, text]) => `<a href="${href}" data-jump>${inline(text)}</a>`)
    .join('<span class="contents__sep">/</span>')}</nav>`;

function questionCard(route, q) {
  const { subject, paper, sitting } = route;
  const id = `${sitting.id}-${q.id}`;
  const views = [
    ['plan', q.planLabel ?? sitting.planLabel ?? 'Essay plan', q.plan],
    ['why', sitting.whyLabel ?? 'Why this is predicted', q.why],
    ['evidence', 'Evidence bank', q.evidence],
  ].filter(([, , body]) => body);
  return `<article class="qcard glass" id="${id}" data-open="false">
    <div class="qcard__head">
      <div class="qcard__meta">
        <span class="qcard__num">${q.label ?? `Question ${q.n}`}</span>
        ${q.paraphrased ? '<span class="note-inline">wording paraphrased</span>' : ''}
        ${q.badge ?? sitting.badge ? `<span class="badge badge--${(q.badge ?? sitting.badge).kind}">${inline((q.badge ?? sitting.badge).text)}</span>` : ''}
        <a class="qcard__link" href="${href(subject, paper, sitting, q.id)}" data-copy>${icons.link}Link</a>
      </div>
      <h2 class="qcard__title">${inline(q.title)}</h2>
      ${q.prompt ? `<div class="qcard__prompt md">${md(q.prompt)}</div>` : ''}
      ${q.tags?.length ? `<p class="qcard__tags">${q.tags.map((t) => inline(t)).join(', ')}</p>` : ''}
    </div>
    <button class="toggle" type="button" data-toggle aria-expanded="false" aria-controls="${id}-body">
      <span data-toggle-label>Show ${(views[0]?.[1] ?? 'essay plan').toLowerCase()}</span><span class="toggle__hint">${views.map((v) => v[1].toLowerCase()).join(' · ')}</span><span class="toggle__chev">${icons.down}</span>
    </button>
    <div class="qcard__body" id="${id}-body"><div class="qcard__inner"><div class="qcard__content">
      ${views.length > 1 ? `<div class="atabs" role="tablist">${views.map(([k, label], i) => `<button class="atab" type="button" role="tab" data-atab="${k}" aria-selected="${i === 0}">${label}</button>`).join('')}</div>` : ''}
      ${views.map(([k, , body], i) => `<div class="md apanel" data-apanel="${k}" ${i ? 'hidden' : ''}>${md(body)}</div>`).join('')}
    </div></div></div>
  </article>`;
}

function topicCard(route, group, t) {
  const { subject, paper, sitting } = route;
  const id = `${sitting.id}-${t.id}`;
  return `<article class="qcard glass" id="${id}" data-open="false">
    <div class="qcard__head">
      <div class="qcard__meta"><span class="qcard__num">${inline(group.short ?? group.title)}</span>${t.tag ? `<span>${inline(t.tag)}</span>` : ''}
        <a class="qcard__link" href="${href(subject, paper, sitting, t.id)}" data-copy>${icons.link}Link</a></div>
      <h2 class="qcard__title">${inline(t.title)}</h2>
      ${t.hook ? `<div class="qcard__prompt md">${md(t.hook)}</div>` : ''}
    </div>
    <button class="toggle" type="button" data-toggle aria-expanded="false"><span data-toggle-label>Show fact file</span><span class="toggle__hint">what happened · debate · exam hook</span><span class="toggle__chev">${icons.down}</span></button>
    <div class="qcard__body"><div class="qcard__inner"><div class="qcard__content"><div class="md">${md(t.md)}</div></div></div></div>
  </article>`;
}

function renderPage(route) {
  setMath(route.subject?.id === 'econ');
  const page = $('#page');
  const { paper, sitting } = route;
  if (!sitting) {
    page.innerHTML = hero(route) + `<div class="empty glass"><h2>No papers here yet</h2>${md(paper.empty ?? 'Send the papers over and they will appear as tabs here, in the same format as Business Paper 1.')}</div>`;
    return;
  }
  if (sitting.kind === 'notes' && sitting.subpages) {
    renderChapter(route);
    return;
  }
  if (sitting.kind === 'flashcards') {
    renderFlashcards(route);
    return;
  }
  if (sitting.kind === 'guide' || sitting.kind === 'notes') {
    const numbered = sitting.kind === 'notes';
    page.innerHTML =
      hero(route) +
      contents(sitting.sections.map((s, i) => [`#${sitting.id}-${s.id}`, (numbered ? `${i + 1}. ` : '') + s.title])) +
      sitting.sections
        .map((s, i) => `<section class="panel" id="${sitting.id}-${s.id}"><h2 class="panel__title">${numbered ? `<span class="panel__num">${i + 1}</span>` : ''}${inline(s.title)}</h2><div class="md">${md(s.md)}</div></section>`)
        .join('');
    return;
  }
  if (sitting.kind === 'topics') {
    page.innerHTML =
      hero(route) +
      contents(sitting.groups.map((g) => [`#${sitting.id}-${g.id}`, g.title])) +
      `<div class="toolbar"><span class="toolbar__title">${sitting.groups.reduce((n, g) => n + g.topics.length, 0)} fact files</span><button class="btn" data-expand="open">Open all</button><button class="btn" data-expand="close">Close all</button></div>` +
      sitting.groups
        .map(
          (g) => `<div class="section-head" id="${sitting.id}-${g.id}"><h2>${inline(g.title)}</h2></div>
          ${g.intro ? `<div class="section-intro md">${md(g.intro)}</div>` : ''}
          <div class="qlist">${g.topics.map((t) => topicCard(route, g, t)).join('')}</div>
          ${g.extra ? `<div class="md" style="margin-top:18px">${md(g.extra)}</div>` : ''}`
        )
        .join('');
    return;
  }
  // Questions may be grouped into sections (e.g. Section A / Section B)
  const groups = [];
  for (const q of sitting.questions) {
    const key = q.section ?? '';
    if (!groups.length || groups[groups.length - 1].key !== key) groups.push({ key, qs: [] });
    groups[groups.length - 1].qs.push(q);
  }
  const intros = sitting.sectionNotes ?? {};
  page.innerHTML =
    hero(route) +
    (sitting.notes ? `<div class="md" style="margin-bottom:28px">${md(sitting.notes)}</div>` : '') +
    `<div class="toolbar"><span class="toolbar__title">${sitting.questions.length} questions · ${sitting.answer ?? 'answer two'}</span><button class="btn" data-expand="open">Open all</button><button class="btn" data-expand="close">Close all</button></div>` +
    groups
      .map((g) =>
        (g.key ? `<div class="section-head"><h2>${inline(g.key)}</h2>${intros[g.key] ? `<p>${inline(intros[g.key])}</p>` : ''}</div>` : '') +
        `<div class="qlist">${g.qs.map((q) => questionCard(route, q)).join('')}</div>`)
      .join('');
}

/* Study notes split into one sub-page per chapter: #/<subject>/<paper>/<sitting>/<chapter> */
const chapterOf = (sitting, id) => sitting.sections.find((s) => s.id === id) ?? sitting.sections[0];
const chapNum = (sitting, s, i) => (sitting.unit ? s.num ?? '' : String(i + 1));
const headingId = (sitting, ch, i) => `${sitting.id}-${ch.id}-h${i + 1}`;

function renderChapter(route) {
  const { subject, paper, sitting } = route;
  const secs = sitting.sections;
  const ch = chapterOf(sitting, route.anchor);
  const n = secs.indexOf(ch);
  const link = (s) => href(subject, paper, sitting, s.id);
  // "chapter 6" in the text becomes a link to that sub-page
  const word = sitting.unit ? `${sitting.unit}s?` : '[Cc]hapter';
  const body = md(ch.md).replace(new RegExp(`(?<!(?:document|BUU1158\\d), )\\b(${word}) (\\d{1,2})((?:\\.\\d+)?)\\b`, 'g'), (m, w, d, sub) => {
    const t = sitting.unit ? secs.find((x) => x.num === d) : secs[Number(d) - 1];
    return t && t !== ch ? `<a class="xref" href="${link(t)}">${w} ${d}${sub}</a>` : m;
  });
  const pager = `<nav class="pager">${n > 0 ? `<a class="pager__btn" href="${link(secs[n - 1])}"><span>Previous</span>${chapNum(sitting, secs[n - 1], n - 1) ? chapNum(sitting, secs[n - 1], n - 1) + '. ' : ''}${inline(secs[n - 1].short ?? secs[n - 1].title)}</a>` : '<span></span>'}${
    n < secs.length - 1 ? `<a class="pager__btn pager__btn--next" href="${link(secs[n + 1])}"><span>Next</span>${chapNum(sitting, secs[n + 1], n + 1) ? chapNum(sitting, secs[n + 1], n + 1) + '. ' : ''}${inline(secs[n + 1].short ?? secs[n + 1].title)}</a>` : '<span></span>'}</nav>`;
  $('#page').innerHTML =
    hero(route) +
    `<section class="panel" id="${sitting.id}-${ch.id}"><p class="chapter-eyebrow">${sitting.unit ? (ch.num ? `${sitting.unit} ${ch.num}` : inline(ch.short ?? 'Overview')) : `Chapter ${n + 1} of ${secs.length}`}</p><h2 class="panel__title">${inline(ch.title)}</h2><div class="chapter-contents"></div><div class="md">${body}</div></section>` +
    pager;
  const heads = $$('#page .panel .md > h3');
  heads.forEach((h, i) => (h.id = headingId(sitting, ch, i)));
  if (heads.length > 1)
    $('#page .chapter-contents').outerHTML = contents(heads.map((h) => [`#${h.id}`, h.textContent]), 'In this chapter');
  else $('#page .chapter-contents').remove();
  document.title = `${ch.short ?? ch.title} · ${sitting.label} · ${subject.label} ${paper.label} · ${SITE.title}`;
}

/* ==========================================================================
   Interactions
   ========================================================================== */
/* ==========================================================================
   Flashcards: sets listed vertically, one large card at a time.
   Left/right arrows (or ← →) move between cards; click (or Space) flips.
   Route: #/<subject>/<paper>/<sitting>/<deck>/<card number>
   ========================================================================== */
const fc = { sitting: null, deck: null, base: '', order: [], i: 0, shuffled: false };
const fcIcons = {
  prev: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
  next: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  shuffle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/></svg>',
};
const deckOf = (sitting, id) => sitting.decks.find((d) => d.id === id) ?? sitting.decks[0];
const fcCardFromHash = () => parseInt(location.hash.replace(/^#\/?/, '').split('/')[4], 10) || 1;

function renderFlashcards(route) {
  const { subject, paper, sitting } = route;
  const deck = deckOf(sitting, route.anchor);
  Object.assign(fc, { sitting, deck, base: href(subject, paper, sitting, deck.id), order: deck.cards.map((_, k) => k), shuffled: false });
  $('#page').innerHTML =
    hero(route) +
    `<div class="fc">
      <nav class="fc__decks" aria-label="Flashcard sets">
        <p class="fc__decks-label">${sitting.decks.length} sets</p>
        ${sitting.decks.map((d, k) => `<a class="fc__deck" href="${href(subject, paper, sitting, d.id)}" ${d === deck ? 'aria-current="true"' : ''}>
          <span class="fc__deck-num">${d.num ?? k + 1}</span><span class="fc__deck-name">${inline(d.title)}</span><span class="fc__deck-count">${d.cards.length}</span></a>`).join('')}
      </nav>
      <section class="fc__main" aria-label="${plain(deck.title)}">
        <div class="fc__head">
          <p class="eyebrow">${inline(deck.label ?? 'Set ' + (deck.num ?? sitting.decks.indexOf(deck) + 1))} · ${deck.cards.length} cards</p>
          <h2 class="fc__title">${inline(deck.title)}</h2>
          ${deck.intro ? `<div class="fc__intro md">${md(deck.intro)}</div>` : ''}
        </div>
        <div class="fc__stage">
          <button class="fc__arrow" type="button" data-fc="prev" aria-label="Previous card">${fcIcons.prev}</button>
          <div class="fc__card" role="button" tabindex="0" data-fc="flip" data-flipped="false" aria-label="Flashcard: click to flip">
            <div class="fc__inner">
              <div class="fc__face fc__face--front"></div>
              <div class="fc__face fc__face--back" aria-hidden="true"></div>
            </div>
          </div>
          <button class="fc__arrow" type="button" data-fc="next" aria-label="Next card">${fcIcons.next}</button>
        </div>
        <div class="fc__bar">
          <button class="fc__arrow fc__arrow--small" type="button" data-fc="prev" aria-label="Previous card">${fcIcons.prev}</button>
          <span class="fc__count" aria-live="polite"></span>
          <button class="fc__arrow fc__arrow--small" type="button" data-fc="next" aria-label="Next card">${fcIcons.next}</button>
        </div>
        <div class="fc__progress" aria-hidden="true"><span></span></div>
        <div class="fc__foot">
          <span class="fc__side" data-side="front">Question</span>
          <span class="fc__hint">Click the card to flip · <kbd>←</kbd> <kbd>→</kbd> to move · <kbd>Space</kbd> to flip</span>
          <button class="btn fc__shuffle" type="button" data-fc="shuffle" aria-pressed="false">${fcIcons.shuffle} Shuffle</button>
        </div>
      </section>
    </div>`;
  fcShow(fcCardFromHash() - 1, false);
}

function fcShow(i, push = true) {
  const { deck, order } = fc;
  if (!deck) return;
  fc.i = Math.min(Math.max(i, 0), order.length - 1);
  const card = deck.cards[order[fc.i]];
  const el = $('.fc__card');
  if (!el) return;
  el.classList.add('fc__card--instant');
  el.dataset.flipped = 'false';
  $('.fc__face--front', el).innerHTML = `${card.tag ? `<span class="fc__tag">${inline(card.tag)}</span>` : ''}<div class="fc__q">${md(card.q)}</div>`;
  $('.fc__face--back', el).innerHTML = `<span class="fc__tag">${card.tag ? inline(card.tag) : 'Answer'}</span><div class="fc__a md">${md(card.a)}</div>`;
  void el.offsetWidth;
  el.classList.remove('fc__card--instant');
  fcSide(false);
  $('.fc__count').textContent = `${fc.i + 1} / ${order.length}`;
  $('.fc__progress span').style.width = `${((fc.i + 1) / order.length) * 100}%`;
  $$('[data-fc="prev"]').forEach((b) => (b.disabled = fc.i === 0));
  $$('[data-fc="next"]').forEach((b) => (b.disabled = fc.i === order.length - 1));
  if (push && !fc.shuffled) history.replaceState(null, '', `${fc.base}/${fc.i + 1}`);
}

function fcSide(back) {
  const el = $('.fc__card');
  el.dataset.flipped = String(back);
  $('.fc__face--front', el).setAttribute('aria-hidden', String(back));
  $('.fc__face--back', el).setAttribute('aria-hidden', String(!back));
  const side = $('.fc__side');
  side.dataset.side = back ? 'back' : 'front';
  side.textContent = back ? 'Answer' : 'Question';
}
const fcFlip = () => fcSide($('.fc__card').dataset.flipped !== 'true');
const fcMove = (d) => { if (fc.i + d >= 0 && fc.i + d < fc.order.length) fcShow(fc.i + d); };

function fcShuffle(btn) {
  fc.shuffled = !fc.shuffled;
  const n = fc.deck.cards.length;
  fc.order = [...Array(n).keys()];
  if (fc.shuffled) for (let k = n - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [fc.order[k], fc.order[j]] = [fc.order[j], fc.order[k]]; }
  btn.setAttribute('aria-pressed', String(fc.shuffled));
  if (!fc.shuffled) history.replaceState(null, '', `${fc.base}/1`);
  fcShow(0);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-fc]');
  if (!b || !fc.deck) return;
  if (b.dataset.fc === 'flip') { if (!fc.swiped) fcFlip(); fc.swiped = false; }
  else if (b.dataset.fc === 'prev') fcMove(-1);
  else if (b.dataset.fc === 'next') fcMove(1);
  else if (b.dataset.fc === 'shuffle') fcShuffle(b);
});
document.addEventListener('keydown', (e) => {
  if (!$('.fc__card') || e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); fcMove(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); fcMove(-1); }
  else if ((e.key === ' ' || e.key === 'Enter') && (e.target === document.body || e.target.closest('.fc__card'))) { e.preventDefault(); fcFlip(); }
});
let fcTouch = null;
document.addEventListener('touchstart', (e) => { if (e.target.closest('.fc__card')) fcTouch = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', (e) => {
  if (fcTouch === null) return;
  const dx = e.changedTouches[0].clientX - fcTouch;
  fcTouch = null;
  if (Math.abs(dx) > 50) { fc.swiped = true; fcMove(dx < 0 ? 1 : -1); setTimeout(() => (fc.swiped = false), 400); }
});

function setOpen(card, open) {
  card.dataset.open = String(open);
  const btn = $('[data-toggle]', card);
  btn.setAttribute('aria-expanded', String(open));
  const label = $('[data-toggle-label]', card);
  label.textContent = open ? label.textContent.replace(/^Show/, 'Hide') : label.textContent.replace(/^Hide/, 'Show');
}

function focusAnchor(route, smooth) {
  if (route.sitting?.subpages) { window.scrollTo(0, 0); return; }
  if (!route.anchor || !route.sitting) { if (!smooth) window.scrollTo(0, 0); return; }
  const el = document.getElementById(`${route.sitting.id}-${route.anchor}`);
  if (!el) return;
  if (el.classList.contains('qcard')) setOpen(el, true);
  const go = () => el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  go();
  if (!smooth) { setTimeout(go, 350); document.fonts?.ready.then(go); }
}

document.addEventListener('click', (e) => {
  const t = e.target;
  const toggle = t.closest('[data-toggle]');
  if (toggle) { const card = toggle.closest('.qcard'); setOpen(card, card.dataset.open !== 'true'); return; }
  const atab = t.closest('[data-atab]');
  if (atab) {
    const card = atab.closest('.qcard');
    $$('[data-atab]', card).forEach((b) => b.setAttribute('aria-selected', String(b === atab)));
    $$('[data-apanel]', card).forEach((p) => (p.hidden = p.dataset.apanel !== atab.dataset.atab));
    return;
  }
  const exp = t.closest('[data-expand]');
  if (exp) { $$('.qcard').forEach((c) => setOpen(c, exp.dataset.expand === 'open')); return; }
  const jump = t.closest('[data-jump]');
  if (jump) { e.preventDefault(); document.querySelector(jump.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const subj = t.closest('[data-subject]');
  if (subj) {
    if (shell.dataset.collapsed === 'true' && innerWidth > 900) {
      const s = SUBJECTS.find((x) => x.id === subj.dataset.subject);
      location.hash = href(s, s.papers[0], s.papers[0].sittings[0]);
      return;
    }
    const wrap = subj.closest('.subject');
    const open = wrap.dataset.open !== 'true';
    wrap.dataset.open = String(open);
    subj.setAttribute('aria-expanded', String(open));
    openSubjects[subj.dataset.subject] = open;
    store.set('schols-open', openSubjects);
    return;
  }
  const copy = t.closest('[data-copy]');
  if (copy && navigator.clipboard) {
    navigator.clipboard.writeText(location.href.split('#')[0] + copy.getAttribute('href')).catch(() => {});
  }
  if (t.closest('.side__paper')) shell.dataset.drawer = 'false';
});

$('#collapse').addEventListener('click', () => {
  const v = shell.dataset.collapsed !== 'true';
  shell.dataset.collapsed = String(v);
  store.set('schols-collapsed', v);
});
$('#menu').addEventListener('click', () => (shell.dataset.drawer = shell.dataset.drawer === 'true' ? 'false' : 'true'));
$('#scrim').addEventListener('click', () => (shell.dataset.drawer = 'false'));
shell.dataset.collapsed = String(store.get('schols-collapsed', false));

/* Zoom (focus) mode: hide sidebar, top bars and page header, leaving just the content */
function setFocus(on) {
  document.documentElement.dataset.focus = String(on);
  store.set('schols-focus', on);
}
$('#focus-on').addEventListener('click', () => setFocus(true));
$('#focus-off').addEventListener('click', () => setFocus(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.documentElement.dataset.focus === 'true' && !e.target.closest('input')) setFocus(false); });
setFocus(store.get('schols-focus', false));

/* Theme */
function paintTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('#theme').innerHTML = dark ? icons.sun : icons.moon;
  $('#theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#232224' : '#e9e6e0');
}
$('#theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store.set('schols-theme', next);
  paintTheme();
});

/* ==========================================================================
   Search
   ========================================================================== */
const INDEX = [];
for (const s of SUBJECTS)
  for (const p of s.papers)
    for (const t of p.sittings) {
      const where = `${s.label} ${p.label} · ${t.label}`;
      (t.questions ?? []).forEach((q) => INDEX.push({ where, title: q.title, url: href(s, p, t, q.id), text: plain([q.title, q.prompt, (q.tags ?? []).join(' '), q.plan, q.evidence].join(' ')) }));
      if (t.subpages)
        t.sections.forEach((x, ci) => {
          const parts = x.md.split(/^## /m);
          INDEX.push({ where: `${where} · ${chapNum(t, x, ci) ? chapNum(t, x, ci) + '. ' : ''}${x.short ?? x.title}`, title: x.title, url: href(s, p, t, x.id), text: plain(x.title + ' ' + parts[0]) });
          parts.slice(1).forEach((part, hi) => {
            const nl = part.indexOf('\n');
            const head = nl < 0 ? part : part.slice(0, nl);
            INDEX.push({ where: `${where} · ${chapNum(t, x, ci) ? chapNum(t, x, ci) + '. ' : ''}${x.short ?? x.title}`, title: head, url: href(s, p, t, x.id), jump: headingId(t, x, hi), text: plain(head + ' ' + part) });
          });
        });
      else (t.sections ?? []).forEach((x) => INDEX.push({ where, title: x.title, url: href(s, p, t) + '', jump: `${t.id}-${x.id}`, text: plain(x.title + ' ' + x.md) }));
      (t.decks ?? []).forEach((d) => d.cards.forEach((c, ci) => INDEX.push({ where: `${where} · ${d.short ?? d.title}`, title: plain(c.q), url: `${href(s, p, t, d.id)}/${ci + 1}`, text: plain([c.tag, c.q, c.a].join(' ')) })));
      (t.groups ?? []).forEach((g) => g.topics.forEach((x) => INDEX.push({ where: `${where} · ${g.short ?? g.title}`, title: x.title, url: href(s, p, t, x.id), text: plain([x.title, x.hook, x.md].join(' ')) })));
    }

const box = $('#search');
const results = $('#results');
let active = 0;
function search(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) { results.hidden = true; return; }
  const hits = INDEX.map((r) => {
    const title = r.title.toLowerCase(), text = r.text.toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (!text.includes(term) && !title.includes(term)) return null;
      score += (title.includes(term) ? 6 : 0) + Math.min(5, text.split(term).length - 1);
    }
    return { r, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 14);
  active = 0;
  const mark = (s) => terms.reduce((acc, t) => acc.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>'), s);
  results.innerHTML = hits.length
    ? hits.map(({ r }, i) => {
        const pos = r.text.toLowerCase().indexOf(terms[0]);
        const snip = r.text.slice(Math.max(0, pos - 60), pos + 140).replace(/</g, '&lt;');
        return `<a class="result" href="${r.url}" ${r.jump ? `data-jumpto="${r.jump}"` : ''} data-active="${i === 0}"><div class="result__where">${r.where}</div><div class="result__title">${mark(r.title.replace(/[*_]/g, ''))}</div><div class="result__snip">${mark(snip)}</div></a>`;
      }).join('')
    : `<div class="results__empty">Nothing found for “${q.replace(/</g, '&lt;')}”.</div>`;
  results.hidden = false;
}
box.addEventListener('input', () => search(box.value));
box.addEventListener('focus', () => box.value && search(box.value));
box.addEventListener('keydown', (e) => {
  const items = $$('.result', results);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    active = (active + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % Math.max(items.length, 1);
    items.forEach((el, i) => (el.dataset.active = String(i === active)));
    items[active]?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') { items[active]?.click(); }
  else if (e.key === 'Escape') { results.hidden = true; box.blur(); }
});
results.addEventListener('click', (e) => {
  const a = e.target.closest('.result');
  if (!a) return;
  results.hidden = true;
  box.value = '';
  $('.searchbox').classList.remove('is-open');
  if (a.dataset.jumpto) {
    e.preventDefault();
    location.hash = a.getAttribute('href');
    setTimeout(() => document.getElementById(a.dataset.jumpto)?.scrollIntoView({ behavior: 'smooth' }), 60);
  }
});
document.addEventListener('click', (e) => { if (!e.target.closest('.searchbox')) results.hidden = true; });
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== box && !e.target.closest('input')) { e.preventDefault(); $('.searchbox').classList.add('is-open'); box.focus(); }
});
$('#search-open').addEventListener('click', () => { $('.searchbox').classList.toggle('is-open'); box.focus(); });

/* ==========================================================================
   Boot
   ========================================================================== */
let last = null;
function route() {
  const r = parseRoute();
  const key = `${r.subject.id}/${r.paper.id}/${r.sitting?.id}` + (r.sitting?.subpages ? `/${chapterOf(r.sitting, r.anchor).id}` : '') + (r.sitting?.kind === 'flashcards' ? `/${deckOf(r.sitting, r.anchor).id}` : '');
  renderSidebar(r);
  renderTop(r);
  if (r.sitting?.kind !== 'flashcards') fc.deck = null;
  if (key !== last) {
    renderPage(r);
    if (!r.sitting?.subpages) document.title = `${r.sitting ? r.sitting.label + ' · ' : ''}${r.subject.label} ${r.paper.label} · ${SITE.title}`;
    focusAnchor(r, false);
    last = key;
  } else if (r.sitting?.kind === 'flashcards') {
    fcShow(fcCardFromHash() - 1, false);
  } else if (!r.sitting?.subpages) {
    focusAnchor(r, true);
  }
  shell.dataset.drawer = 'false';
}
addEventListener('hashchange', route);
paintTheme();
route();
