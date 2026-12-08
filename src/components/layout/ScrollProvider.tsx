"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { recordInAppNavigation } from "@/lib/nav-history";

/**
 * Owns scrolling for the whole page: Lenis drives it, GSAP's ticker drives
 * Lenis, and ScrollTrigger reads from it. Every animation lives inside a
 * gsap.matchMedia() block, so `prefers-reduced-motion` users get the plain
 * document with no pinning, no parallax, and nothing hidden.
 *
 * Split into two effects on purpose.
 *
 * This component sits in the root layout, so it does not remount when a
 * visitor opens /experience or /projects/<id> and comes back — but the
 * homepage sections do. Lenis is attached to the window and survives that;
 * every GSAP target and ScrollTrigger is a reference to a specific element,
 * and those become detached nodes the moment the route changes. Built once,
 * they left the returning page with dead triggers, stale measurements and
 * reveals that never ran again.
 *
 * So: the scroll engine is built once, and everything that points at elements
 * is rebuilt per navigation. Rebuilding Lenis too would be the simpler code
 * and the wrong behaviour — it would jump the scroll position on every route
 * change.
 */
export function ScrollProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const firstRender = useRef(true);

  // Every route change after the first is somewhere a back control can
  // return to. This component already re-runs per navigation, so it is the
  // cheapest honest place to count them.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    recordInAppNavigation();
  }, [pathname]);

  // ---------------- The scroll engine. Built once. ----------------
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    // Exposed as the conventional escape hatch: lets anything outside React
    // (debugging, tooling) drive the page through the same scroll instance.
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /**
     * Anchor links go through Lenis so they land in the right place.
     *
     * Two forms are handled. "#about" is a same-page jump. "/#about" is what
     * the nav and footer use, because they also render on /experience and the
     * project pages, where a bare hash finds nothing — it fails silently *and*
     * pushes a history entry, so the back button then returns you to the page
     * you were already on and the whole nav feels dead.
     *
     * On the home page a "/#id" link is intercepted and scrolled. Anywhere
     * else it is left alone, so the browser really does navigate home.
     */
    const onAnchorClick = (event: MouseEvent) => {
      // Let modified clicks (new tab, download, middle-click) behave normally.
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"], a[href^="/#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const hash = href.startsWith("/#") ? href.slice(1) : href;
      if (hash === "#") return;

      // Away from home, "/#id" is a genuine navigation — don't swallow it.
      const onHome = window.location.pathname === "/";
      if (href.startsWith("/#") && !onHome) return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -24 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(raf);
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ------- Everything bound to elements. Rebuilt per navigation. -------
  useEffect(() => {
    const lenis = lenisRef.current;

    /**
     * Arriving at "/#projects": a nav chip from a detail page, a shared link,
     * or the back link when there is no in-app history to return to.
     *
     * Re-asserted until the page stops moving underneath it, not scrolled
     * once. The pinned About sequence inserts a spacer taller than the
     * viewport during ScrollTrigger's refresh, and fonts settle a beat after
     * that; a single scroll taken before either lands leaves the visitor a
     * section or two above the one they asked for, because the offset was
     * measured against a page that was about to grow.
     *
     * It gives up the moment the visitor touches the page — a scroll they
     * started themselves outranks the one the URL asked for — and after
     * half a second of a stable layout.
     */
    let hashFrame = 0;
    let stopSettling: (() => void) | undefined;

    if (lenis && window.location.hash.length > 1) {
      const target = document.querySelector<HTMLElement>(
        window.location.hash,
      );
      if (target) {
        const interrupts = [
          "wheel",
          "touchstart",
          "keydown",
          "pointerdown",
        ] as const;

        let cancelled = false;
        let lastTop = NaN;
        let stableFrames = 0;

        const onUserInput = () => {
          cancelled = true;
        };
        interrupts.forEach((name) =>
          window.addEventListener(name, onUserInput, { passive: true }),
        );
        stopSettling = () => {
          cancelled = true;
          interrupts.forEach((name) =>
            window.removeEventListener(name, onUserInput),
          );
        };

        const settle = () => {
          if (cancelled) return;

          const top = Math.round(
            target.getBoundingClientRect().top + window.scrollY,
          );
          if (top !== lastTop) {
            lastTop = top;
            stableFrames = 0;
            lenis.scrollTo(target, { offset: -24, immediate: true });
          } else if (++stableFrames > 30) {
            stopSettling?.();
            return;
          }
          hashFrame = window.requestAnimationFrame(settle);
        };
        hashFrame = window.requestAnimationFrame(settle);
      }
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
      },
      (context) => {
        const { motionOk, desktop } = context.conditions as {
          motionOk: boolean;
          desktop: boolean;
        };
        if (!motionOk) return;

        // Resolved to elements rather than passed as selector strings.
        // This block now runs per navigation, and the hero only exists on the
        // homepage — handed a selector that matches nothing, GSAP warns to the
        // console on every visit to a detail page.

        // --- Hero headline lines ---
        const heroLines = gsap.utils.toArray<HTMLElement>(
          "[data-reveal='line']",
        );
        if (heroLines.length > 0) {
          gsap.set(heroLines, { yPercent: 110 });
          gsap.to(heroLines, {
            yPercent: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.08,
            delay: 0.15,
          });
        }

        // --- Hero supporting copy: on load, not on scroll ---
        const heroRise = gsap.utils.toArray<HTMLElement>(
          "[data-reveal='rise']",
        );
        if (heroRise.length > 0) {
          gsap.fromTo(
            heroRise,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power2.out",
              stagger: 0.09,
              delay: 0.35,
            },
          );
        }

        // --- Grid staggers ---
        // A [data-reveal-group] animates its own children in sequence, so a
        // row of cards arrives one after another instead of as one block.
        // Collected first, and skipped by the generic pass below, or each
        // card would be animated twice and fight itself.
        const grouped = new Set<HTMLElement>();
        gsap.utils
          .toArray<HTMLElement>("[data-reveal-group]")
          .forEach((group) => {
            const children = gsap.utils.toArray<HTMLElement>(
              group.querySelectorAll("[data-reveal='fade']"),
            );
            if (children.length === 0) return;
            children.forEach((child) => grouped.add(child));

            gsap.fromTo(
              children,
              { opacity: 0, y: 26 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out",
                stagger: 0.08,
                scrollTrigger: { trigger: group, start: "top 85%", once: true },
              },
            );
          });

        // --- Generic scroll reveals ---
        const reveals = gsap.utils
          .toArray<HTMLElement>("[data-reveal='fade']")
          .filter((el) => !grouped.has(el));
        reveals.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        // --- Pointer tilt on cards (fine pointers only) ---
        const tiltCleanups: Array<() => void> = [];
        if (desktop && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((card) => {
            const rotX = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
            const rotY = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });

            const onMove = (e: PointerEvent) => {
              const r = card.getBoundingClientRect();
              rotX(-((e.clientY - r.top) / r.height - 0.5) * 5);
              rotY(((e.clientX - r.left) / r.width - 0.5) * 5);
            };
            const onLeave = () => {
              rotX(0);
              rotY(0);
            };

            gsap.set(card, { transformPerspective: 900, transformOrigin: "center" });
            card.addEventListener("pointermove", onMove);
            card.addEventListener("pointerleave", onLeave);
            tiltCleanups.push(() => {
              card.removeEventListener("pointermove", onMove);
              card.removeEventListener("pointerleave", onLeave);
            });
          });
        }

        // --- Pinned About sequence (desktop only) ---
        if (desktop) {
          const stage = document.querySelector<HTMLElement>("[data-pin-stage]");
          const panelList =
            document.querySelector<HTMLElement>("[data-pin-panels]");
          const panels = gsap.utils.toArray<HTMLElement>("[data-pin-panel]");

          if (stage && panelList && panels.length > 1) {
            // Stacking is opt-in so the un-animated document stays readable.
            panelList.dataset.stacked = "true";

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: stage,
                start: "center center",
                end: () => `+=${panels.length * 60}%`,
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            gsap.set(panels[0], { opacity: 1, y: 0 });
            gsap.set(panels.slice(1), { opacity: 0, y: 40 });

            // Sequential hand-offs: hold, swap, hold. Relative positions keep
            // exactly one transition in flight at any scroll position.
            panels.forEach((panel, i) => {
              if (i === 0) return;
              tl.to(
                panels[i - 1],
                { opacity: 0, y: -40, duration: 0.4, ease: "power2.in" },
                "+=0.5",
              ).to(
                panel,
                { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
                "<0.15",
              );
            });
            tl.to({}, { duration: 0.5 });
          }
        }

        return () => {
          tiltCleanups.forEach((fn) => fn());
          const panelList =
            document.querySelector<HTMLElement>("[data-pin-panels]");
          if (panelList) delete panelList.dataset.stacked;
          const touched = gsap.utils.toArray<HTMLElement>(
            "[data-reveal='fade'], [data-reveal='rise'], [data-reveal='line'], [data-pin-panel], [data-tilt]",
          );
          if (touched.length > 0) gsap.set(touched, { clearProps: "all" });
        };
      },
    );

    ScrollTrigger.refresh();

    return () => {
      if (hashFrame) window.cancelAnimationFrame(hashFrame);
      stopSettling?.();
      mm.revert();
    };
  }, [pathname]);

  return null;
}
