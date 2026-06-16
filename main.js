// SocialFly — Kinetic: scroll reveals, stat counters, parallax, progress bar.
// Mark JS as available so reveal elements start hidden (otherwise they stay visible).
document.documentElement.classList.add('js');

// ---- scroll reveal ----
const reveals = [...document.querySelectorAll('[data-reveal]')];
reveals.forEach((el) => {
  const d = el.getAttribute('data-delay');
  if (d) el.style.transitionDelay = d + 'ms';
});

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      revealIO.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((el) => revealIO.observe(el));

// ---- animated counters ----
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const dur = 1500;
    let start = null;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(ease * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(step);
    countIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));

// ---- parallax + scroll progress bar ----
const parallax = [...document.querySelectorAll('[data-parallax]')];
const bar = document.getElementById('progress');
const onScroll = () => {
  const y = window.scrollY;
  parallax.forEach((el) => {
    const s = parseFloat(el.getAttribute('data-parallax')) || 0;
    el.style.transform = 'translateY(' + y * s + 'px)';
  });
  const h = document.documentElement.scrollHeight - window.innerHeight;
  if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
