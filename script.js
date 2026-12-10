// Bouton « revenir en haut »
const backTop = document.getElementById('backTop');

if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.style.display = window.scrollY > 500 ? 'block' : 'none';
  });

  backTop.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}
