// The back-end tools as pages inside Sveltia (docs/admin-shell.md).
// Each tool is its existing page in a frame. A frame is made the first time you open it and then kept, only hidden,
// so changing menu item never loses unsaved work. The tools themselves are not changed.
(() => {
'use strict';
// the list is window.cpTools in index.html; "own" = the addresses that belong to a tool (its own, with or without the last /)
// later: true = a tool you reach from Overview. It opens in here too, and joins the menu once it has been opened.
const PAGES = window.cpTools.map(t => ({ ...t, own: new RegExp('^' + t.url.replace(/\/$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$') }));
const frames = new Map();
if (!location.hash || location.hash === '#/') location.hash = '#/pages/posts';   // open on Posts

const ours = PAGES.map(p => `[aria-label="${p.label}"]`).join(), LATER = PAGES.filter(p => p.later);
const MENU = 'button[role=radio][aria-label="Contents"]', HEAD = `[role=toolbar]:has(${MENU})`;
const style = document.createElement('style');
style.textContent = `.cp-frame{position:fixed;border:0;background:#fff;z-index:1}.cp-frame[hidden]{display:none}.cp-frame:not([data-ready]){visibility:hidden}.cp-slot{width:100%;height:100%}
/* Sveltia's menu shows icons only: add the words, and put the tools before its own two pages */
.sui.select-button-group:has(${MENU}) button:not([aria-label="Contents"],[aria-label="Assets"],${ours},[aria-label="Menu"]){display:none}
@media(min-width:768px){${HEAD} .buttons:has(${MENU}){flex:0 0 auto!important;width:auto!important}}
${HEAD} .sui.search-bar{flex:0 1 340px!important;min-width:0!important;width:auto!important;margin-left:auto}
button[role=radio]:is([aria-label="Contents"],[aria-label="Assets"]){order:1}
${LATER.map(p => `html:not([data-cp-open~="${p.id}"]) .sui.select-button-group:has(${MENU}) button[role=radio][aria-label="${p.label}"]{display:none}`).join('\n')}
@media(min-width:768px){
 button[role=radio].iconic:is([aria-label="Contents"],[aria-label="Assets"],${ours}){width:auto!important;aspect-ratio:auto!important;padding:0 10px!important;gap:6px;white-space:nowrap}
 ${PAGES.map(p => `button[role=radio][aria-label="${p.label}"]::after{content:"${p.label}"}`).join('\n ')}
 button[role=radio][aria-label="Contents"]::after{content:"Settings and forms"}
 button[role=radio][aria-label="Assets"]::after{content:"Files"}
}
/* a tablet has room for the words, not for words and icons; if the menu is still too long it slides */
@media(min-width:768px) and (max-width:999px){
 button[role=radio].iconic:is([aria-label="Contents"],[aria-label="Assets"],${ours}) .icon{display:none}
 button[role=radio][aria-label="Contents"]::after{content:"Settings"}
 ${HEAD} .buttons:has(${MENU}){flex:0 1 auto!important;min-width:0;overflow-x:auto;scrollbar-width:none}
 ${HEAD} .buttons:not(:has(${MENU})){flex:0 0 auto!important;width:auto!important;margin-left:auto}   /* the right-hand group keeps only the room it needs, so the menu never slides while it fits */
}
/* phone: the words under the three icons */
@media(max-width:767px){
 button[role=radio].iconic:is([aria-label="Contents"],[aria-label="Assets"],[aria-label="Menu"]){flex-direction:column;gap:1px;width:auto!important;min-width:72px;height:auto!important;aspect-ratio:auto!important;padding:4px 8px!important}
 button[role=radio]:is([aria-label="Contents"],[aria-label="Assets"],[aria-label="Menu"])::after{font-size:11px;line-height:1.2}
 button[role=radio][aria-label="Contents"]::after{content:"Settings"}
 button[role=radio][aria-label="Assets"]::after{content:"Files"}
 button[role=radio][aria-label="Menu"]::after{content:"Tools"}
}
.cp-ask{border:1px solid currentColor;border-radius:8px;padding:20px;max-width:min(420px,90vw);font:15px/1.5 system-ui,sans-serif;background:#fff;color:#111}
.cp-ask::backdrop{background:rgba(0,0,0,.35)}
.cp-ask p{margin:0 0 16px}.cp-ask div{display:flex;flex-wrap:wrap;gap:10px}
.cp-ask button{font:inherit;min-height:44px;padding:8px 14px;border:1px solid #111;border-radius:6px;background:#fff;color:#111;cursor:pointer}
.cp-ask button:first-child{background:#111;color:#fff}
/* the + says what it does */
button[aria-label="Create Entry or Assets"]{width:auto!important;aspect-ratio:auto!important;padding:0 10px!important;gap:4px}
button[aria-label="Create Entry or Assets"]::after{content:"New"}
/* each tool has its own title, so Sveltia's second one goes; on phones its bar stays for the back arrow */
[role=toolbar]:has(+ .main-inner .cp-slot) h2{visibility:hidden}
@media(min-width:768px){[role=toolbar]:has(+ .main-inner .cp-slot){display:none!important}}
.cp-mode{flex:0 0 auto;font:inherit;color:inherit;background:none;border:1px solid currentColor;border-radius:4px;padding:5px 10px;cursor:pointer}
.cp-mode:focus-visible{outline:2px solid currentColor;outline-offset:2px}
html[data-cp-mode=terminal] ${HEAD}{background:#0a0a0a!important;color:#ff6b1a!important}
html[data-cp-mode=terminal] ${HEAD} button{color:#ff6b1a!important}`;
document.head.append(style);

// Terminal / Clean: one switch for the tools and for Sveltia around them. The tools listen for the saved choice.
if (window.cpModeSwitch === true) {
  const MODE = 'cp-studio-theme', root = document.documentElement;
  const mode = () => { try { return localStorage.getItem(MODE) === 'terminal' ? 'terminal' : 'clean'; } catch { return 'clean'; } };
  function dress() {
    const now = mode(), theme = now === 'terminal' ? 'dark' : 'light';
    if (root.dataset.cpMode !== now) root.dataset.cpMode = now;
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    // the button lives in Sveltia's top bar, or beside the back arrow on a phone; put it back if Sveltia redraws the bar
    const account = innerWidth >= 768 && [...document.querySelectorAll(HEAD + ' .buttons')].pop();
    const bar = account || document.querySelector('[role=toolbar]:has(+ .main-inner .cp-slot) .inner');
    let b = document.querySelector('.cp-mode');
    if (!bar) { b?.remove(); return; }
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'cp-mode';
      b.onclick = () => { try { localStorage.setItem(MODE, mode() === 'terminal' ? 'clean' : 'terminal'); } catch {} dress(); };
    }
    if (b.parentElement !== bar) account ? bar.prepend(b) : bar.append(b);
    const label = now === 'terminal' ? 'Clean' : 'Terminal';
    if (b.textContent !== label) b.textContent = label;
  }
  setInterval(dress, 300); addEventListener('storage', e => { if (e.key === MODE) dress(); });
  new MutationObserver(dress).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  dress();
}

// does this tool have something not saved? Asked the way the browser asks, so every tool that warns on leaving is covered
function unsaved(win) { try { const e = new win.Event('beforeunload', { cancelable: true }); win.dispatchEvent(e); return e.defaultPrevented; } catch { return false; } }
function ask(page, go) {
  document.querySelector('.cp-ask')?.remove();
  const d = document.createElement('dialog'), t = document.createElement('p'), row = document.createElement('div'); d.className = 'cp-ask';
  t.textContent = page.label + ' has changes you have not saved. Opening this would lose them.';
  for (const [text, fn] of [['Keep my changes', () => {}], ['Open it and lose them', go]]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = () => { d.close(); fn(); }; row.append(b); }
  d.append(t, row); d.onclose = () => d.remove(); document.body.append(d); d.showModal();
}

// open an address in the right place; false = not one of ours, leave it to the browser
function route(address, base) {
  let u; try { u = new URL(address, base); } catch { return false; }
  if (u.origin !== location.origin) return false;
  if (/^\/admin\/?(index\.html)?$/.test(u.pathname)) { location.hash = u.hash || '#/'; return true; }
  const page = PAGES.find(p => p.own.test(u.pathname));
  if (!page) return false;
  const made = frames.has(page.id), frame = frameFor(page, u.href);
  // an address with nothing extra only means "go to this tool": keep what is open there
  if (made && (u.search || u.hash)) {
    const w = frame.contentWindow, same = w.location.pathname + w.location.search === u.pathname + u.search;
    const go = () => { w.location.assign(u.href); if (same) w.location.reload(); };   // a change of # alone does not reload a page
    if (unsaved(w)) ask(page, () => { w.addEventListener('beforeunload', e => e.stopImmediatePropagation(), { capture: true, once: true }); go(); }); else go();
  }
  location.hash = '#/pages/' + page.id;
  return true;
}

// runs in every page a frame loads, before it is first painted: hide the old top bar and send links between tools through the menu
function prepare(frame, page) {
  let doc, win; try { doc = frame.contentDocument; win = frame.contentWindow; } catch { return; }
  if (!doc || !doc.head || doc.cpPrepared || win.location.href === 'about:blank') return;
  doc.cpPrepared = true; frame.dataset.ready = '';
  const css = doc.createElement('style');
  css.textContent = '#cp-owner,#cp-float{display:none!important}';
  doc.head.append(css);
  doc.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute('download')) return;
    const u = new URL(a.href, win.location.href);
    if (u.origin === location.origin && page.own.test(u.pathname) && a.target !== '_blank') return;   // moving inside the same tool
    if (route(a.href, win.location.href)) { e.preventDefault(); return; }
    if (a.target !== '_blank' && /^https?:$/.test(u.protocol)) { e.preventDefault(); window.open(u.href, '_blank', 'noopener'); }
  });
  const open = win.open.bind(win);
  win.open = (address, ...rest) => address && route(address, win.location.href) ? null : open(address, ...rest);
}

function frameFor(page, address) {
  let frame = frames.get(page.id);
  if (frame) return frame;
  frame = document.createElement('iframe');
  frame.className = 'cp-frame'; frame.title = page.label; frame.hidden = true;
  frame.src = address || page.url;
  frame.addEventListener('load', () => { frame.dataset.ready = ''; prepare(frame, page); });
  document.body.append(frame);
  frames.set(page.id, frame);
  document.documentElement.dataset.cpOpen = [...frames.keys()].join(' ');   // the menu shows the later ones from now on
  const early = () => { if (!frame.hidden) prepare(frame, page); requestAnimationFrame(early); };   // before each paint: "load" waits for every photo
  early();
  return frame;
}

for (const page of PAGES) {
  const Slot = () => {
    const { createElement, useEffect, useRef } = CMS.React;
    const ref = useRef(null);
    useEffect(() => {
      const slot = ref.current, frame = frameFor(page);
      const place = () => {
        const r = slot.getBoundingClientRect();
        Object.assign(frame.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      };
      place(); frame.hidden = false;
      const watch = new ResizeObserver(place); watch.observe(slot); watch.observe(document.documentElement);
      const settle = setInterval(place, 250);
      return () => { watch.disconnect(); clearInterval(settle); frame.hidden = true; };
    }, []);
    return createElement('div', { ref, className: 'cp-slot' });
  };
  CMS.registerCustomPage({ id: page.id, label: page.label, icon: page.icon, component: Slot });
}
})();
