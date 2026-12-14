// "Where did you go?" search and the "check the locations" review after an upload.
import { $, el, urlGroup } from './dom.js';
import { t, placeName, countryName } from '../i18n.js';
import { search, searchOnline } from '../data/destinations.js';
import { distanceKm } from '../geo.js';

/**
 * Resolves with the chosen destination, or null if the user closed the window.
 * Offline results show instantly; online results (small towns, Chinese names) are appended a moment later.
 */
export function pickPlace() {
  const dialog = $('#search'), input = $('#search-input'), list = $('#search-results');
  return new Promise(resolve => {
    let chosen = null, timer = 0, ticket = 0;
    const choose = place => { chosen = place; dialog.close(); };
    const row = p => el('li', {},
      el('button', { type: 'button', onclick: () => choose(p) },
        el('strong', { textContent: placeName(p) }), el('small', { textContent: countryName(p.cc) })));
    const none = () => el('li', { className: 'empty-row', textContent: t('noResults') });

    const render = () => {
      const q = input.value.trim(), mine = ++ticket;
      const local = q ? search(q) : []; // no suggestions until the user types
      clearTimeout(timer);
      list.replaceChildren(...local.map(row));
      if (q.length < 2) {
        if (q && !local.length) list.append(none());
        return;
      }
      // Wait for a pause in typing, then ask the online service
      timer = setTimeout(async () => {
        let more = [];
        try { more = await searchOnline(q); } catch (err) { console.warn(err); }
        if (mine !== ticket) return; // the user kept typing
        list.append(...more
          .filter(m => !local.some(l => l.cc === m.cc && distanceKm(l, m) < 30))
          .map(row));
        if (!list.children.length) list.append(none());
      }, 300);
    };

    input.value = '';
    input.oninput = render;
    input.onkeydown = e => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); list.querySelector('button')?.click(); }
    };
    dialog.addEventListener('close', () => resolve(chosen), { once: true });
    render();
    dialog.showModal();
    input.focus();
  });
}

/**
 * groups: [{ place | null, photos: [] }]. Resolves with the (possibly edited) groups,
 * or null if cancelled.
 */
export function reviewGroups(groups) {
  const dialog = $('#review'), list = $('#review-list'), urls = urlGroup();
  return new Promise(resolve => {
    let confirmed = false;
    const render = () => {
      urls.clear();
      list.replaceChildren(...groups.map(group => el('li', {},
        el('div', { className: 'thumbs' },
          ...group.photos.slice(0, 4).map(p => el('img', { src: urls.make(p.thumb), alt: p.name }))),
        el('div', { className: 'where' },
          el('strong', { textContent: group.place ? placeName(group.place) : t('unknown') }),
          el('small', { textContent: t('photos', group.photos.length) })),
        el('button', { type: 'button', className: group.place ? 'btn' : 'btn primary', textContent: t(group.place ? 'change' : 'choose'),
          onclick: async () => { const p = await pickPlace(); if (p) { group.place = p; render(); } } }),
      )));
    };
    $('#review-save').onclick = () => { confirmed = true; dialog.close(); };
    dialog.addEventListener('close', () => { urls.clear(); resolve(confirmed ? groups : null); }, { once: true });
    render();
    dialog.showModal();
  });
}
