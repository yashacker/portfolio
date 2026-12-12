/* =========================================================
   Yashwan Goddeti portfolio: interactions
   - custom cursor (from the old site)
   - mobile menu
   - Lenis smooth scroll + GSAP ScrollTrigger
   - hero "stickers slap on" intro + mouse parallax
   - road that draws itself in Next up
   - video edit previews + lightbox
   ========================================================= */

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Custom cursor (kept from the old site) ---------- */
const cursor = document.querySelector('.cursor-dot');
if (finePointer && cursor) {
  addEventListener('pointermove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  }, { passive: true });
  document.querySelectorAll('a, button, .project, .skill').forEach((el) => {
    el.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
  });
}

/* ---------- Mobile menu ---------- */
const nav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Close' : 'Menu';
});
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = 'Menu';
}));

/* Placeholder links do nothing until you add the real URL */
document.querySelectorAll('a[aria-disabled="true"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));

/* ---------- Smooth scroll + scroll animations ---------- */
const hasGsap = typeof window.gsap !== 'undefined';
let lenis = null;

if (!reduceMotion && typeof window.Lenis !== 'undefined') {
  lenis = new Lenis({ lerp: 0.1, anchors: true });
  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}

if (hasGsap && !reduceMotion) {
  /* The one big moment: hero stickers get slapped on, one after another */
  gsap.from('.hero-pop', {
    scale: 1.6, rotate: () => gsap.utils.random(-25, 25), autoAlpha: 0,
    duration: 0.55, ease: 'back.out(2.2)', stagger: 0.09, delay: 0.2,
    clearProps: 'scale,rotate,opacity,visibility',
  });

  /* The polka-dot road draws itself as you scroll through Next up */
  const reveal = document.querySelector('.road-reveal');
  if (reveal && window.ScrollTrigger) {
    const len = reveal.getTotalLength();
    gsap.set(reveal, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(reveal, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: '.road-wrap', start: 'top 75%', end: 'bottom 70%', scrub: 0.6 },
    });
  }
}

/* ---------- Hero mouse parallax ---------- */
if (finePointer && !reduceMotion) {
  const layers = [...document.querySelectorAll('.hero [data-depth]')];
  let frame = 0;
  addEventListener('pointermove', (e) => {
    if (scrollY > innerHeight) return;            // only while the hero is on screen
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      layers.forEach((el) => {
        const d = Number(el.dataset.depth);
        el.style.translate = `${x * d}px ${y * d}px`;
      });
    });
  }, { passive: true });
}

/* ---------- Video edit previews ---------- */
/* Previews only play while on screen. If a preview file is missing, the placeholder label stays visible. */
const previews = document.querySelectorAll('video[data-autoplay]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) { target.preload = 'auto'; target.play().catch(() => {}); }
      else target.pause();
    });
  }, { threshold: 0.3 });
  previews.forEach((v) => io.observe(v));
}

/* ---------- Lightbox ---------- */
const lightbox = document.querySelector('.lightbox');
const frameBox = lightbox.querySelector('.lightbox-frame');
document.querySelectorAll('.edit[data-drive]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.drive;
    frameBox.innerHTML = `<iframe src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen title="Video edit"></iframe>`;
    lightbox.showModal();
    lenis?.stop();
  });
});
const closeLightbox = () => lightbox.close();
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
lightbox.addEventListener('close', () => { frameBox.innerHTML = ''; lenis?.start(); });
