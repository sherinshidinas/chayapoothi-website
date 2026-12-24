/**
 * Chayapoothi motion system.
 *
 * Principles
 * - One easing family (expo/power4 out), 0.8–1.3 s for reveals, 60–90 ms staggers.
 * - Things arrive once and then stay still. Nothing loops or floats.
 * - Movement follows the content: text rises out of a line mask, photographs are
 *   unveiled from the bottom like a blind, layers drift at different depths.
 * - Loaded after the page is idle, so it never delays the first paint. The hero
 *   entrance is CSS (see Hero.astro) so it never waits for this file.
 * - Nothing runs when the visitor prefers reduced motion, and everything is fully
 *   visible without it.
 *
 * Hooks used in the markup
 * - [data-split]          heading lines rise out of a mask when scrolled into view.
 * - [data-reveal]         fades up once. [data-reveal="stagger"] does it child by child.
 * - [data-reveal-img]     the photograph inside is unveiled from the bottom, with a slow settle.
 * - [data-depth="0.12"]   drifts at that rate while crossing the screen (tablet and up).
 * - [data-arch-rise]      the tea-room arch flattens as the section rises into view.
 */

type Gsap = typeof import('gsap').gsap;
type SplitTextT = typeof import('gsap/SplitText').SplitText;

function whenIdle(fn: () => void) {
  if ('requestIdleCallback' in window) window.requestIdleCallback(fn, { timeout: 1200 });
  else setTimeout(fn, 200);
}

async function loadGsap(): Promise<{ gsap: Gsap; SplitText: SplitTextT }> {
  const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText'),
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  return { gsap, SplitText };
}

const NO_REDUCE = '(prefers-reduced-motion: no-preference)';
const EASE = 'power4.out';

/** True when the element starts below the fold, so an entrance never hides content already on screen. */
const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

function splitHeadings(gsap: Gsap, SplitText: SplitTextT) {
  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    if (!belowFold(el)) return;
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.15,
          ease: EASE,
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      },
    });
  });
}

function reveals(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    if (!belowFold(el)) return;
    const targets = el.dataset.reveal === 'stagger' ? Array.from(el.children) : el;
    gsap.from(targets, {
      y: 26,
      opacity: 0,
      duration: 1,
      ease: EASE,
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal-img]').forEach((el) => {
    if (!belowFold(el)) return;
    const img = el.querySelector('img, .photo-gap');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    tl.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.out', clearProps: 'clipPath' });
    if (img) tl.from(img, { scale: 1.22, duration: 1.8, ease: 'expo.out', clearProps: 'scale' }, 0);
  });
}

function parallax(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((el) => {
    const depth = parseFloat(el.dataset.depth ?? '0');
    if (!depth) return;
    gsap.fromTo(
      el,
      { y: () => window.innerHeight * depth * 0.5 },
      {
        y: () => -window.innerHeight * depth * 0.5,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.9, invalidateOnRefresh: true },
      },
    );
  });
}

function archRise(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>('[data-arch-rise]').forEach((el) => {
    const r = (k: number) => () => `50% ${Math.round(el.offsetWidth * k)}px`;
    gsap.fromTo(
      el,
      { borderTopLeftRadius: r(0.2), borderTopRightRadius: r(0.2) },
      {
        borderTopLeftRadius: r(0.06),
        borderTopRightRadius: r(0.06),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 20%', scrub: 0.6, invalidateOnRefresh: true },
      },
    );
  });
}

/** Start motion for the current page. Safe to call on every page. */
export function startMotion() {
  whenIdle(async () => {
    if (!window.matchMedia(NO_REDUCE).matches) return;
    if (!document.querySelector('[data-split], [data-reveal], [data-reveal-img], [data-depth], [data-arch-rise]')) return;
    const { gsap, SplitText } = await loadGsap();
    await document.fonts.ready;
    gsap.matchMedia().add(NO_REDUCE, () => {
      splitHeadings(gsap, SplitText);
      reveals(gsap);
      if (window.matchMedia('(min-width: 768px)').matches) {
        parallax(gsap);
        archRise(gsap);
      }
    });
  });
}
