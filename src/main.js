import Lenis from "lenis";
import gsap from "gsap";
import { GRADMY_CONFIG } from "./config.js";
import { initHeroTimeline } from "./animations/heroTimeline.js";
import { initMagneticCta } from "./interactions/magneticCta.js";

window.GRADMY_CONFIG = GRADMY_CONFIG;

function bootstrap() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Initialize Lenis smooth scrolling (lightweight, respects reduced motion)
  let lenis = null;
  let lenisTicker = null;
  if (!reducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(lenisTicker);
    gsap.ticker.lagSmoothing(0);
  }

  // Initialize GSAP Entrance & Marquee Timeline
  const cleanupTimeline = initHeroTimeline({ reducedMotion });

  // Initialize Magnetic CTA & Configurable Action
  const cleanupCta = initMagneticCta({ reducedMotion });

  // Clean up animations and Lenis on teardown
  const cleanupAll = () => {
    cleanupTimeline();
    cleanupCta();
    if (lenisTicker) gsap.ticker.remove(lenisTicker);
    if (lenis) lenis.destroy();
  };

  window.addEventListener("pagehide", cleanupAll, { once: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
