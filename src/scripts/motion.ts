/**
 * Selected motion, loaded after the page is idle so it never delays the first paint.
 * Nothing loops, and nothing runs when the visitor prefers reduced motion.
 */

type Gsap = typeof import('gsap').gsap;

function whenIdle(fn: () => void) {
  if ('requestIdleCallback' in window) window.requestIdleCallback(fn, { timeout: 2000 });
  else setTimeout(fn, 300);
}

async function loadGsap(): Promise<Gsap> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  return gsap;
}

const NO_REDUCE = '(prefers-reduced-motion: no-preference)';

/** True when the element starts below the fold, so an entrance will not make it jump. */
const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;

/** Slide snack trays in from their own edge, once. */
function trayEntrances(gsap: Gsap, selector: string) {
  gsap.utils.toArray<HTMLElement>(selector).forEach((img) => {
    if (!belowFold(img)) return;
    const fromRight = img.getBoundingClientRect().left > window.innerWidth / 2;
    gsap.from(img, {
      x: fromRight ? 90 : -90,
      rotate: fromRight ? 6 : -6,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: img, start: 'top 88%', once: true },
    });
  });
}

export function startHomeMotion() {
  whenIdle(async () => {
    if (!window.matchMedia(NO_REDUCE).matches) return;
    const gsap = await loadGsap();
    const mm = gsap.matchMedia();
    mm.add(NO_REDUCE, () => {
      // The pan turns slowly as the hero scrolls away.
      const pan = document.querySelector('[data-hero-pan]');
      if (pan) {
        gsap.to(pan, {
          rotate: 14,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
      }
      trayEntrances(gsap, '.tray__img');

      // The grape tea glass rises gently into place.
      const glass = document.querySelector('[data-tea-glass]');
      if (glass && belowFold(glass)) {
        gsap.from(glass, {
          y: 80,
          ease: 'none',
          scrollTrigger: { trigger: '#teas', start: 'top bottom', end: 'top 30%', scrub: 0.6 },
        });
      }
    });
  });
}

export function startSnacksMotion() {
  whenIdle(async () => {
    if (!window.matchMedia(NO_REDUCE).matches) return;
    const gsap = await loadGsap();
    gsap.matchMedia().add(NO_REDUCE, () => {
      const pan = document.querySelector('[data-hero-pan]');
      if (pan) {
        gsap.to(pan, {
          rotate: -12,
          ease: 'none',
          scrollTrigger: { trigger: pan, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
      }
      trayEntrances(gsap, '[data-tray-img]');
    });
  });
}
