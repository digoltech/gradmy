import gsap from "gsap";
import { GRADMY_CONFIG } from "../config.js";

export function initMagneticCta({ reducedMotion = false } = {}) {
  const button = document.getElementById("gradmy-cta-btn");
  const feedbackEl = document.getElementById("cta-feedback");
  if (!button) return () => {};

  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const cleanups = [];

  if (isFinePointer && !reducedMotion) {
    const xTo = gsap.quickTo(button, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(button, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e) => {
      const rect = button.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * 0.24);
      yTo(relY * 0.28);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    button.addEventListener("mousemove", onMove);
    button.addEventListener("mouseleave", onLeave);

    cleanups.push(() => {
      button.removeEventListener("mousemove", onMove);
      button.removeEventListener("mouseleave", onLeave);
    });
  }

  let feedbackTimer = null;

  const onClick = () => {
    const cfg = window.GRADMY_CONFIG || GRADMY_CONFIG;

    if (typeof cfg.onNotifyClick === "function") {
      cfg.onNotifyClick();
      return;
    }

    if (typeof cfg.ctaUrl === "string" && cfg.ctaUrl.trim().length > 0) {
      window.open(cfg.ctaUrl, "_blank", "noopener,noreferrer");
      return;
    }

    window.dispatchEvent(new CustomEvent("gradmy:notify"));

    if (feedbackEl) {
      feedbackEl.textContent = cfg.fallbackMessage;
      feedbackEl.hidden = false;

      if (!reducedMotion) {
        gsap.fromTo(
          feedbackEl,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        );
      }

      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        feedbackEl.hidden = true;
      }, 5000);
    }
  };

  button.addEventListener("click", onClick);
  cleanups.push(() => {
    button.removeEventListener("click", onClick);
    clearTimeout(feedbackTimer);
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
