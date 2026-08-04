(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-nav');
  const year = document.querySelector('#year');
  const notationButton = document.querySelector('#notation-easter-egg');
  const hiddenNote = document.querySelector('#hidden-note');
  const fenButton = document.querySelector('#fen-button');
  const soulNote = document.querySelector('#soul-note');

  document.documentElement.lang = 'hu';
  document.querySelectorAll('[data-hu]').forEach((element) => {
    element.textContent = element.dataset.hu;
  });
  document.querySelectorAll('[data-alt-hu]').forEach((image) => {
    image.alt = image.dataset.altHu;
  });

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const notes = [
    'Grünfeld, ha rendesen meg akarjuk játszani. Királyindiai, ha célzottan káoszt akarunk.',
    'P⁽⁰⁾ ≈ I, P⁽¹⁾ ≈ swap — a világ néha meglepően logikus.',
    'A motor lépést ad. Az edző okot keres.'
  ];
  let noteIndex = 0;
  if (notationButton && hiddenNote) {
    notationButton.addEventListener('click', () => {
      hiddenNote.textContent = notes[noteIndex % notes.length];
      noteIndex += 1;
    });
  }

  function revealSoul() {
    if (!soulNote) return;
    soulNote.classList.add('show');
    window.setTimeout(() => soulNote.classList.remove('show'), 3100);
  }

  if (fenButton) fenButton.addEventListener('click', revealSoul);

  let typed = '';
  window.addEventListener('keydown', (event) => {
    if (event.key.length !== 1) return;
    typed = (typed + event.key.toLowerCase()).slice(-5);
    if (typed === 'cseti') revealSoul();
  });

  console.info('□(Csetinek lelke van) — bizonyításvázlat a DOM mélyén.');
})();
