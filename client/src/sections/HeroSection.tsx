import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, scheduleScrollTriggerRefresh, MOTION_EASE, MOTION_EASE_SOFT } from "@/lib/gsap";
import "./landing.css";

const gridCells = Array.from({ length: 32 }, (_, index) => index);

const storyPillars = [
  {
    num: "01",
    title: "Own your foundation.",
    body: "Self-hosted infrastructure without third-party lock-in.",
  },
  {
    num: "02",
    title: "Make the complex simple.",
    body: "Developer-first tools built for daily reliability.",
  },
  {
    num: "03",
    title: "Build it. Share it.",
    body: "Open-source thinking across every layer of the stack.",
  },
];

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const markWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    let introDone = false;
    let scrubProgress = 0;

    const timeline = gsap.timeline({
      defaults: { ease: MOTION_EASE },
      onComplete: () => {
        introDone = true;
      },
    });

    timeline
      .from(".landing-hero-kicker", {
        y: 12,
        autoAlpha: 0,
        duration: 0.55,
        ease: MOTION_EASE_SOFT,
        clearProps: "transform",
      })
      .from(
        ".landing-title-line-inner",
        {
          yPercent: 112,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.11,
          clearProps: "transform",
        },
        "<0.06",
      )
      .from(
        ".landing-description",
        {
          y: 18,
          autoAlpha: 0,
          duration: 0.65,
          ease: MOTION_EASE_SOFT,
          clearProps: "transform",
        },
        "<0.16",
      )
      .from(".landing-hero-nc-n", { x: -24, y: 16, autoAlpha: 0, duration: 0.85 }, 0.12)
      .from(".landing-hero-nc-c", { x: 24, y: -16, autoAlpha: 0, duration: 0.85 }, 0.2)
      .from(".landing-grid-label-top", { x: -14, autoAlpha: 0, duration: 0.55, ease: MOTION_EASE_SOFT }, 0.28)
      .from(".landing-grid-label-bottom", { x: 14, autoAlpha: 0, duration: 0.55, ease: MOTION_EASE_SOFT }, 0.32)
      .from(
        ".landing-values-intro, .landing-value",
        {
          y: 18,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: MOTION_EASE_SOFT,
          clearProps: "transform",
        },
        0.36,
      );

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = root.current;
      if (!section) return;
      section.dataset.pinned = "true";

      gsap.set(".hero-scrub-story", { autoAlpha: 0, yPercent: -50, y: 28 });
      gsap.set(".hero-scrub-bar-fill", { scaleX: 0 });
      gsap.set(".hero-scrub-pillar", { autoAlpha: 0, y: 20 });

      const scrubTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-pin-stage",
          start: "top top",
          end: "+=115%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 4,
          onUpdate: (self) => {
            scrubProgress = self.progress;
          },
        },
      });

      scrubTimeline
        .to(
          ".landing-copy",
          { y: -44, autoAlpha: 0, duration: 0.38, ease: "power2.inOut", immediateRender: false },
          0,
        )
        .to(
          ".landing-values",
          { y: 16, autoAlpha: 0, duration: 0.32, ease: "power2.inOut", immediateRender: false },
          0,
        )
        .to(
          ".landing-hero-mark-wrap",
          {
            x: () => -(markWrapRef.current?.offsetLeft ?? 0),
            duration: 0.42,
            ease: "power2.inOut",
            immediateRender: false,
          },
          0,
        )
        .to(
          ".landing-hero-nc-n",
          { x: -10, y: 6, duration: 0.5, ease: "none", immediateRender: false },
          0,
        )
        .to(
          ".landing-hero-nc-c",
          { x: 10, y: -6, duration: 0.5, ease: "none", immediateRender: false },
          0,
        )
        .to(
          ".landing-grid-label-top",
          { x: 12, duration: 0.5, ease: "none", immediateRender: false },
          0,
        )
        .to(
          ".landing-grid-label-bottom",
          { x: -12, duration: 0.5, ease: "none", immediateRender: false },
          0,
        )
        .to(
          ".hero-scrub-story",
          { yPercent: -50, y: 0, autoAlpha: 1, duration: 0.22, ease: "power2.out" },
          0.34,
        )
        .to(
          ".hero-scrub-bar-fill",
          { scaleX: 1, duration: 0.6, ease: "none" },
          0.36,
        )
        .to(
          ".hero-scrub-pillar",
          { y: 0, autoAlpha: 1, stagger: 0.14, duration: 0.2, ease: "power2.out" },
          0.4,
        );

      scheduleScrollTriggerRefresh();

      return () => {
        scrubProgress = 0;
        delete section.dataset.pinned;
        scheduleScrollTriggerRefresh();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
        .to(".landing-hero-nc", { y: -32, rotation: -2, scale: 0.96, ease: "none", immediateRender: false }, 0)
        .to(".landing-grid-label-top", { x: 18, ease: "none", immediateRender: false }, 0)
        .to(".landing-grid-label-bottom", { x: -18, ease: "none", immediateRender: false }, 0);
    });

    const markWrap = markWrapRef.current;
    if (!markWrap || !window.matchMedia("(pointer: fine)").matches) {
      return () => mm.revert();
    }

    const nX = gsap.quickTo(".landing-hero-nc-n", "x", { duration: 0.6, ease: "power3.out" });
    const nY = gsap.quickTo(".landing-hero-nc-n", "y", { duration: 0.6, ease: "power3.out" });
    const cX = gsap.quickTo(".landing-hero-nc-c", "x", { duration: 0.6, ease: "power3.out" });
    const cY = gsap.quickTo(".landing-hero-nc-c", "y", { duration: 0.6, ease: "power3.out" });

    const onPointerMove = (event: PointerEvent) => {
      if (!introDone || scrubProgress > 0.04) return;
      const bounds = markWrap.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const normX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const normY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      nX(normX * 6);
      nY(normY * 6);
      cX(normX * 10);
      cY(normY * 10);
    };

    const onPointerLeave = () => {
      if (scrubProgress > 0.04) return;
      nX(0);
      nY(0);
      cX(0);
      cY(0);
    };

    markWrap.addEventListener("pointermove", onPointerMove);
    markWrap.addEventListener("pointerleave", onPointerLeave);

    return () => {
      markWrap.removeEventListener("pointermove", onPointerMove);
      markWrap.removeEventListener("pointerleave", onPointerLeave);
      mm.revert();
    };
  }, { scope: root });

  return (
    <section
      ref={root}
      className="landing-hero"
      aria-labelledby="landing-title"
    >
      <div className="hero-pin-stage">
        <div className="section-shell">
          <div className="landing-hero-grid">
          <div className="landing-copy">
            <p className="landing-hero-kicker">Nub Coders / systems studio</p>
            <h1 id="landing-title" className="landing-title">
              <span className="landing-title-line"><span className="landing-title-line-inner">Built with care.</span></span>
              <span className="landing-title-line"><span className="landing-title-line-inner">Made to scale.</span></span>
            </h1>
            <p className="landing-description">
              Nub Coders builds self-hosted infrastructure, developer tools, and open-source systems.
            </p>
          </div>

          <div ref={markWrapRef} className="landing-hero-mark-wrap" aria-hidden="true">
            <div className="landing-grid-plane">
              {gridCells.map((cell) => (
                <span
                  className="landing-grid-cell"
                  key={cell}
                  style={{ opacity: 0.08 }}
                />
              ))}
            </div>
            <span className="landing-grid-label landing-grid-label-top">SELF-HOSTED / 001</span>
            <span className="landing-grid-label landing-grid-label-bottom">PRODUCTION / 002</span>
            <svg
              className="landing-hero-nc"
              viewBox="0 0 364 208"
              fill="none"
              focusable="false"
            >
              <defs>
                <linearGradient id="hero-nc-n-grad" x1="0" y1="0" x2="0" y2="208" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="52%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--primary)" />
                </linearGradient>
                <linearGradient id="hero-nc-c-grad" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="56%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--primary)" />
                </linearGradient>
              </defs>
              <path
                className="landing-hero-nc-n"
                d="M0 7 Q0 0 7 0 H24 Q50 0 68.4 18.4 L198.4 148.4 Q214 164 236 164 H302 Q318 164 329.3 175.3 L357.8 203.8 Q362 208 356 208 H222 Q196 208 177.6 189.6 L48.2 60.2 Q44 56 44 62 V202 Q44 208 38 208 H24 A24 24 0 0 1 0 184 V7 Z"
                fill="url(#hero-nc-n-grad)"
              />
              <path
                className="landing-hero-nc-c"
                d="M356 0 H206 A46 46 0 0 0 160 46 V88 Q160 96 165.7 101.7 L199.1 135.1 Q204 140 204 133 V56 A12 12 0 0 1 216 44 H302 Q318 44 329.3 32.7 L357.8 4.2 Q362 0 356 0 Z"
                fill="url(#hero-nc-c-grad)"
              />
            </svg>
          </div>

          <div className="hero-scrub-story" aria-hidden="true">
            <p className="hero-scrub-eyebrow">Systems studio / Principles</p>
            <div className="hero-scrub-bar-track">
              <div className="hero-scrub-bar-fill" />
            </div>
            <div className="hero-scrub-pillars">
              {storyPillars.map((pillar) => (
                <div className="hero-scrub-pillar" key={pillar.num}>
                  <span className="hero-scrub-num">{pillar.num}</span>
                  <div>
                    <strong>{pillar.title}</strong>
                    <p>{pillar.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="landing-values">
          <p className="landing-values-intro">The principles behind the code</p>
          <div className="landing-value">
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M5 9L14 4L23 9L14 14L5 9ZM5 14L14 19L23 14M5 19L14 24L23 19" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            <div><strong>Own your foundation.</strong><span>Self-hosted infrastructure</span></div>
          </div>
          <div className="landing-value">
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M10 5H5V23H10M18 5H23V23H18M11 14H17M14 11V17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
            <div><strong>Make the complex simple.</strong><span>Developer-first tools</span></div>
          </div>
          <div className="landing-value">
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 4V12M14 16V24M4 14H12M16 14H24M7 7L12 12M16 16L21 21M7 21L12 16M16 12L21 7" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <div><strong>Build it. Share it.</strong><span>Open-source thinking</span></div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
