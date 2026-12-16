import gsap from "gsap";

export function initHeroTimeline({ reducedMotion = false } = {}) {
  if (reducedMotion) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    // 1. Background softly fades in
    tl.from(".bg-layer", {
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
    });

    // 2. Gradmy. pill reveals
    tl.from(
      '[data-anim="logo"]',
      {
        opacity: 0,
        y: -16,
        scale: 0.94,
        duration: 0.65,
      },
      "-=0.45"
    );

    // 3. LAUNCHING / SOON headline reveals cleanly + capsule O expands smoothly
    tl.from(
      ".launch-heading__line",
      {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      },
      "-=0.35"
    );

    tl.from(
      '[data-anim="capsule"]',
      {
        scaleX: 0.62,
        transformOrigin: "center center",
        duration: 0.8,
        ease: "expo.out",
      },
      "-=0.45"
    );

    // 4. Crossed diagonal ribbons & Laptop frame enter
    tl.from(
      '[data-anim="ribbon-back"], [data-anim="ribbon-front"]',
      {
        opacity: 0,
        scaleX: 0.85,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      },
      "-=0.45"
    );

    tl.from(
      '[data-anim="laptop"]',
      {
        opacity: 0,
        y: 28,
        scale: 0.95,
        duration: 0.85,
        ease: "power3.out",
      },
      "-=0.55"
    );

    // 5. Five course cards stagger into position inside the laptop
    tl.from(
      '[data-anim="card"]',
      {
        opacity: 0,
        y: 16,
        scale: 0.94,
        duration: 0.6,
        stagger: 0.065,
        ease: "back.out(1.2)",
      },
      "-=0.45"
    );

    // 6. Tagline and LEARN | BUILD | GROW pill appear
    tl.from(
      '[data-anim="tagline"]',
      {
        opacity: 0,
        y: 14,
        duration: 0.6,
      },
      "-=0.35"
    );

    tl.from(
      '[data-anim="cta"]',
      {
        opacity: 0,
        y: 14,
        scale: 0.96,
        duration: 0.65,
      },
      "-=0.45"
    );

    // 7. Continuous opposing diagonal marquee ribbons
    gsap.to('[data-marquee="left"]', {
      xPercent: -50,
      duration: 24,
      repeat: -1,
      ease: "none",
    });

    gsap.fromTo(
      '[data-marquee="right"]',
      { xPercent: -50 },
      {
        xPercent: 0,
        duration: 26,
        repeat: -1,
        ease: "none",
      }
    );

    // 8. Subtle ambient background drift
    gsap.to(".bg-radial--primary", {
      y: 24,
      scale: 1.06,
      duration: 14,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".bg-radial--secondary", {
      y: -22,
      scale: 1.05,
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return () => ctx.revert();
}
