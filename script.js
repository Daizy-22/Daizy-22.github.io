window.addEventListener('load', () => {

  // Fade-in hero text
  const title = document.getElementById('hero-title');
  const subtitle = document.getElementById('hero-subtitle');
  const text = document.getElementById('hero-text');

  if (title) {
    title.style.opacity = 1;
    title.style.transform = 'translateY(0)';
  }

  if (subtitle) {
    subtitle.style.opacity = 1;
    subtitle.style.transform = 'translateY(0)';
  }

  if (text) {
    text.style.opacity = 1;
    text.style.transform = 'translateY(0)';
  }

  // Fade-in cartes au scroll
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));

  // Back to top
  const backTop = document.getElementById('backTop');

  if (backTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backTop.style.display = 'block';
      } else {
        backTop.style.display = 'none';
      }
    });

    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
