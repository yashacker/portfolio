const cursor = document.querySelector('.cursor-dot');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (finePointer) {
  window.addEventListener('pointermove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll('a, button, [data-tilt]').forEach((item) => {
    item.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
    item.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
  });
}

const nav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('span').textContent = open ? '−' : '＋';
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.querySelector('span').textContent = '＋';
}));

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('visible'));
}

// Small pointer parallax on the hero only; disabled on touch and reduced-motion devices.
if (finePointer && !reduceMotion) {
  const layers = document.querySelectorAll('[data-parallax]');
  let frame = 0;
  window.addEventListener('pointermove', (event) => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const x = (event.clientX / innerWidth - 0.5) * 2;
      const y = (event.clientY / innerHeight - 0.5) * 2;
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.parallax);
        layer.style.transform = `translate3d(${x * depth * 1000}px, ${y * depth * 700}px, 0) ${layer.classList.contains('hero-backdrop') ? 'scale(1.06)' : ''}`;
      });
    });
  }, { passive: true });
}

// Project tiles use a restrained tilt that returns to flat as soon as the pointer leaves.
if (finePointer && !reduceMotion) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      const rx = ((event.clientY - box.top) / box.height - 0.5) * -2;
      const ry = ((event.clientX - box.left) / box.width - 0.5) * 2;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}
