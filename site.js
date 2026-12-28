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
  try { await navigator.clipboard.writeText(code.textContent); c.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(code); c.textContent = 'Selected'; }
  setTimeout(() => { c.textContent = 'Copy'; }, 1800);
});
