(() => {
  if (!document.body.classList.contains('reference-home')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ribbon = document.querySelector('.reference-ribbon');
  const toggle = document.querySelector('.reference-motion-toggle');
  let paused = reduced.matches;
  function setPaused(value) {
    paused = value;
    ribbon.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Reanudar animación' : 'Pausar animación';
  }
  toggle.addEventListener('click', () => setPaused(!paused));
  reduced.addEventListener('change', () => setPaused(reduced.matches));
  setPaused(paused);

  // One-shot reveals never hide content, block scrolling or delay navigation.
  const nodes = document.querySelectorAll('[data-reference-reveal],.reference-plan-preview,.gallery-stage,.amenity-media,.reference-landscape,.home-community-entries>a>img,.section-heading h2');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduced.matches || document.documentElement.dataset.input === 'keyboard') continue;
        const image = entry.target.matches('.gallery-stage,.amenity-media,.reference-landscape,.reference-plan-preview,img');
        const lateral = entry.target.matches('.amenity-media,.reference-landscape');
        const lines = entry.target.id === 'manifesto-title' ? [...entry.target.children] : [entry.target];
        lines.forEach((line, index) => line.animate([
          { opacity: image ? .35 : .15, transform: lateral ? 'translateX(36px)' : 'translateY(32px)', ...(image ? { clipPath: 'inset(8% 0 0 0)' } : {}) },
          { opacity: 1, transform: 'translate(0,0)', ...(image ? { clipPath: 'inset(0% 0 0 0)' } : {}) }
        ], { duration: image ? 1500 : 1100, delay: index * 130, easing: 'cubic-bezier(0.23,1,0.32,1)' }));
      }
    }, { threshold: .15 });
    nodes.forEach(node => observer.observe(node));
  }
  const source = document.querySelector('#hero-price');
  const target = document.querySelector('[data-reference-price]');
  function syncPrice() {
    target.textContent = /\d/.test(source.textContent) ? source.textContent : 'Ver precios';
    const href = document.querySelector('#hero-price-link').getAttribute('href');
    target.closest('a').setAttribute('href', href);
  }
  new MutationObserver(syncPrice).observe(source, { childList: true, characterData: true, subtree: true });
  syncPrice();
  document.addEventListener('visibilitychange', () => ribbon.classList.toggle('is-background', document.hidden));
})();
