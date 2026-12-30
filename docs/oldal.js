// Trailer: a videó csak kattintásra töltődik.
for (const v of document.querySelectorAll('.vaszon[data-video]')) {
  v.querySelector('.lejatszas').addEventListener('click', (e) => {
    e.preventDefault();
    const video = document.createElement('video');
    video.src = v.dataset.video; video.controls = true; video.autoplay = true; video.playsInline = true;
    v.replaceChildren(video); video.focus();
  });
}
// Képek nagyítása: nyilak, Esc, kattintás a kép mellé. JavaScript nélkül a kép magában nyílik meg.
const ablak = document.querySelector('.nagyito');
const linkek = [...document.querySelectorAll('[data-kep]')];
if (ablak && ablak.showModal) {
  const nagy = ablak.querySelector('img'), felirat = ablak.querySelector('p');
  let hol = 0;
  const mutat = (i) => {
    hol = (i + linkek.length) % linkek.length;
    const kicsi = linkek[hol].querySelector('img');
    nagy.src = linkek[hol].href; nagy.alt = kicsi.alt;
    nagy.width = kicsi.getAttribute('width'); nagy.height = kicsi.getAttribute('height');
    felirat.textContent = kicsi.alt;
  };
  linkek.forEach((l, i) => l.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); mutat(i); ablak.showModal();
  }));
  ablak.querySelector('.elozo').addEventListener('click', () => mutat(hol - 1));
  ablak.querySelector('.kov').addEventListener('click', () => mutat(hol + 1));
  ablak.querySelector('.bezar').addEventListener('click', () => ablak.close());
  ablak.addEventListener('click', (e) => { if (e.target === ablak) ablak.close(); });
  ablak.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mutat(hol - 1);
    if (e.key === 'ArrowRight') mutat(hol + 1);
  });
  ablak.addEventListener('close', () => linkek[hol].focus());
}
// A telefonos menü választás után becsukódik.
const menu = document.querySelector('.keskeny');
if (menu) menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
// Fülek: nyilak, Home, End, kattintás. A kiválasztott fül mindig a látható részre görög.
const sor = document.querySelector('.fulsor');
if (sor) {
  const fulek = [...sor.querySelectorAll('a')], lapkak = fulek.map((f) => document.getElementById(f.hash.slice(1)));
  sor.setAttribute('role', 'tablist');
  const valaszt = (i, gordul = true) => {
    fulek.forEach((f, k) => { f.setAttribute('aria-selected', k === i); f.tabIndex = k === i ? 0 : -1; lapkak[k].hidden = k !== i; });
    if (gordul) sor.scrollTo({ left: fulek[i].offsetLeft - sor.offsetLeft - (sor.clientWidth - fulek[i].offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  fulek.forEach((f, i) => {
    f.setAttribute('role', 'tab'); f.setAttribute('aria-controls', lapkak[i].id);
    lapkak[i].setAttribute('role', 'tabpanel'); lapkak[i].setAttribute('aria-labelledby', f.id);
    f.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); valaszt(i); });
    f.addEventListener('keydown', (e) => {
      if (e.key === ' ') { e.preventDefault(); valaszt(i); return; }
      const hova = { ArrowRight: (i + 1) % fulek.length, ArrowLeft: (i - 1 + fulek.length) % fulek.length, Home: 0, End: fulek.length - 1 }[e.key];
      if (hova === undefined) return;
      e.preventDefault(); valaszt(hova); fulek[hova].focus({ preventScroll: true });
    });
  });
  valaszt(Math.max(0, fulek.findIndex((f) => f.hash === location.hash)), false);
}
