import { gsap, ScrollTrigger, intro, prefersReducedMotion, initSmoothScroll, destroySmoothScroll } from './smooth';

let gsapCtx: gsap.Context | null = null;
let cursorCleanup: (() => void) | null = null;

export function setupPageMotion() {
  cleanupPageMotion();
  initSmoothScroll();

  if (prefersReducedMotion()) {
    document.querySelectorAll<HTMLElement>('[data-scrub-word]').forEach((el) => {
      el.style.opacity = '1';
    });
    return;
  }

  gsapCtx = gsap.context(() => {
    // 1. Hero kinetic intro
    const heroLines = gsap.utils.toArray<HTMLElement>('[data-hero-line] > span');
    const heroFades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]');
    if (heroLines.length || heroFades.length) {
      const tl = gsap.timeline({ delay: intro.delay });
      if (heroLines.length) {
        tl.from(heroLines, {
          yPercent: 118,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
        });
      }
      if (heroFades.length) {
        tl.from(
          heroFades,
          {
            autoAlpha: 0,
            y: 22,
            duration: 0.95,
            ease: 'expo.out',
            stagger: 0.06,
          },
          heroLines.length ? '-=0.85' : 0,
        );
      }
      intro.delay = 0.05;
    }

    // 2. Scroll reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 36,
        autoAlpha: 0,
        duration: 1.0,
        ease: 'expo.out',
        delay: parseFloat(el.dataset.delay || '0'),
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
      const spans = el.querySelectorAll('.w > span');
      if (!spans.length) return;
      gsap.from(spans, {
        yPercent: 75,
        autoAlpha: 0,
        duration: 0.75,
        ease: 'expo.out',
        stagger: 0.03,
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      });
    });

    // 3. Scrubbed voice statement
    const scrubWords = gsap.utils.toArray<HTMLElement>('[data-scrub-word]');
    const statementContainer = document.querySelector<HTMLElement>('[data-statement]');
    if (scrubWords.length && statementContainer) {
      gsap.fromTo(
        scrubWords,
        { opacity: 0.42 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: statementContainer,
            start: 'top 86%',
            end: 'top 38%',
            scrub: true,
          },
        },
      );
    }

    // 4. Pinned horizontal flagship reel on desktop
    const reelSection = document.querySelector<HTMLElement>('[data-reel-section]');
    const reelTrack = document.querySelector<HTMLElement>('[data-reel-track]');
    if (reelSection && reelTrack) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1001px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => Math.max(reelTrack.scrollWidth - window.innerWidth + 80, 0);
        if (distance() <= 0) return;

        gsap.to(reelTrack, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: reelSection,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            start: 'top top',
            end: () => '+=' + distance(),
            onUpdate: (self) => {
              reelSection.style.setProperty('--reel-progress', String(Math.max(0.08, self.progress)));
            },
          },
        });
      });
    }
  });

  // 5. Lerped reticle cursor for fine pointers
  const cursor = document.querySelector<HTMLElement>('[data-reticle-cursor]');
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (cursor && !coarse && !prefersReducedMotion()) {
    const labelSpan = cursor.querySelector('span');
    const xTo = gsap.quickTo(cursor, 'left', { duration: 0.42, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'top', { duration: 0.42, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      cursor.dataset.active = 'true';
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      if (target && labelSpan) {
        cursor.dataset.mode = 'label';
        labelSpan.textContent = target.dataset.cursor || 'Open';
      } else {
        cursor.dataset.mode = 'dot';
      }
    };

    const onLeave = () => {
      cursor.dataset.active = 'false';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    cursorCleanup = () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }

  ScrollTrigger.refresh();
}

export function cleanupPageMotion() {
  if (cursorCleanup) {
    cursorCleanup();
    cursorCleanup = null;
  }
  if (gsapCtx) {
    gsapCtx.revert();
    gsapCtx = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
  destroySmoothScroll();
}

export function playRouteCurtain(accent?: string, label?: string) {
  const curtain = document.querySelector<HTMLElement>('[data-route-curtain]');
  if (!curtain || prefersReducedMotion()) return;
  const labelEl = curtain.querySelector<HTMLElement>('.route-curtain-label');
  if (accent) curtain.style.setProperty('--curtain-accent', accent);
  if (labelEl) labelEl.textContent = label || 'Trace';

  gsap.killTweensOf(curtain);
  gsap
    .timeline()
    .fromTo(
      curtain,
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 0.35, ease: 'expo.inOut' },
    )
    .to(curtain, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.5,
      delay: 0.08,
      ease: 'expo.out',
    });
}
