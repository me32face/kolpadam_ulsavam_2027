import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targets = document.querySelectorAll('.reveal, .reveal-item');
    if (prefersReduced || !('IntersectionObserver' in window) || targets.length === 0) {
      targets.forEach((el) => el.classList.add('visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.02,
          rootMargin: '0px 0px -16px 0px',
        }
      );

      targets.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const heroEl = document.querySelector('.hero');

    const updateParallax = () => {
      ticking = false;
      if (heroEl) {
        const y = Math.min(window.scrollY, 600);
        heroEl.style.setProperty('--hero-scroll', `${y}px`);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
