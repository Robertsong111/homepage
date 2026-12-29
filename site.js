// Abstract and BibTeX open in place; Copy puts the BibTeX entry on the clipboard. The page reads fully without this file.
for (const b of document.querySelectorAll('[data-fold]')) {
  const box = document.getElementById(b.dataset.fold), art = b.closest('article');
  b.setAttribute('aria-controls', box.id);
  b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', () => {
    const open = !box.classList.contains('open');
    art.querySelectorAll('.fold').forEach(f => f.classList.toggle('open', f === box && open));
    art.querySelectorAll('[data-fold]').forEach(x => x.setAttribute('aria-expanded', String(x === b && open)));
  });
}
for (const c of document.querySelectorAll('.copy')) c.addEventListener('click', async () => {
  const code = c.parentElement.querySelector('code');
  try { await navigator.clipboard.writeText(code.textContent); c.textContent = 'Copied'; c.classList.add('done'); }
  catch { getSelection().selectAllChildren(code); c.textContent = 'Selected'; }
  setTimeout(() => { c.textContent = 'Copy'; c.classList.remove('done'); }, 1800);
});

// The nav is fixed as a bar once the cover is out of sight. The current section is the last one whose top is above
// mid-viewport, and at the very end of the page it is the last section. A section the reader has just chosen in the
// nav (or the one named in the address) stays current while its top is in the upper half of the screen.
const nav = document.querySelector('nav'), cover = document.querySelector('.cover');
const tabs = [...nav.querySelectorAll('a')], parts = tabs.map(a => document.querySelector(a.hash));
const end = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
let picked = -1, at = 0;
function place() {
  nav.classList.toggle('stuck', cover.getBoundingClientRect().bottom < 1);
  const top = parts[picked]?.getBoundingClientRect().top;
  if (!(top >= 0 && (top <= innerHeight / 2 || scrollY === at && end()))) picked = -1;
  let now = picked;
  if (now < 0) {
    parts.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= innerHeight / 2) now = i; });
    if (end()) now = parts.length - 1;
  }
  tabs.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
}
function pick() { at = scrollY; picked = tabs.findIndex(a => a.hash === location.hash); place(); }
tabs.forEach(a => a.addEventListener('click', e => e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || setTimeout(pick)));
addEventListener('scroll', place, { passive: true });
addEventListener('resize', place);
addEventListener('load', pick);
addEventListener('hashchange', () => setTimeout(pick));
place();
