import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, prepStrokeDraw, scheduleScrollTriggerRefresh, MOTION_EASE, MOTION_EASE_SOFT } from "@/lib/gsap";
import { principles } from "@/data/principles";

function PrincipleSymbol({ index }: { index: number }) {
  const shapes = [
    <path key="clarity" d="M6 8h20M6 16h14M6 24h20" />,
    <path key="iterate" d="M25 12a10 10 0 1 0 0 9M25 5v7h-7" />,
    <path key="maintenance" d="m16 4 11 7-11 7-11-7ZM5 17l11 7 11-7M5 23l11 7 11-7" />,
    <path key="communicate" d="M5 6h22v16H15l-7 6v-6H5ZM10 12h12M10 17h8" />,
  ];
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      {shapes[index]}
    </svg>
  );
}

export default function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const headingTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".studio-heading",
        start: "top 85%",
        toggleActions: "play none none none",
        fastScrollEnd: true,
      },
    });

    headingTimeline
      .from(".studio-heading > div:first-child > *", {
        y: 24,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: MOTION_EASE,
        clearProps: "transform",
      })
      .from(
        ".studio-story > *",
        {
          y: 20,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: MOTION_EASE_SOFT,
          clearProps: "transform",
        },
        "<0.12",
      );

    const mm = gsap.matchMedia();

    const buildPrinciplesTimeline = ({
      offset,
      slotGap,
      scrollTrigger,
      hold = false,
    }: {
      offset: number;
      slotGap: number;
      scrollTrigger: ScrollTrigger.Vars;
      hold?: boolean;
    }) => {
      const rows = gsap.utils.toArray<HTMLElement>(".studio-principle");
      if (!rows.length) return;

      const principlesTimeline = gsap.timeline({ scrollTrigger });

      rows.forEach((row, index) => {
        const fromLeft = index % 2 === 0;
        const startX = fromLeft ? -offset : offset;
        const at = index * slotGap;

        const rule = row.querySelector<HTMLElement>(".studio-principle-rule");
        const content = row.querySelectorAll(".studio-principle-symbol, h3, p");
        const path = row.querySelector<SVGPathElement>(".studio-principle-symbol svg path");
        const preparedPath = prepStrokeDraw(path ? [path] : []);

        if (rule) {
          gsap.set(rule, {
            scaleX: 0,
            transformOrigin: fromLeft ? "left center" : "right center",
          });
          principlesTimeline.to(
            rule,
            { scaleX: 1, duration: 0.16, ease: "power2.out" },
            at,
          );
        }

        if (content.length) {
          gsap.set(content, { x: startX, autoAlpha: 0 });
          principlesTimeline.to(
            content,
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.18,
              stagger: 0.018,
              ease: "power3.out",
            },
            at + 0.02,
          );
        }

        if (preparedPath.length) {
          principlesTimeline.to(
            preparedPath,
            { strokeDashoffset: 0, duration: 0.19, ease: "power2.out" },
            at + 0.04,
          );
        }
      });

      if (hold) {
        principlesTimeline.to({}, { duration: 0.12 }, 0.88);
      }
    };

    mm.add("(min-width: 1024px)", () => {
      const section = root.current;
      if (!section) return;
      section.dataset.pinned = "true";

      buildPrinciplesTimeline({
        offset: 140,
        slotGap: 0.22,
        hold: true,
        scrollTrigger: {
          trigger: ".studio-pin-stage",
          start: "top top",
          end: "+=200%",
          pin: true,
          pinSpacing: true,
          scrub: 1.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
        },
      });

      scheduleScrollTriggerRefresh();

      return () => {
        delete section.dataset.pinned;
        scheduleScrollTriggerRefresh();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      buildPrinciplesTimeline({
        offset: 56,
        slotGap: 0.23,
        scrollTrigger: {
          trigger: ".studio-principles",
          start: "top 92%",
          end: "bottom 35%",
          scrub: 1.35,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="about" className="studio-section" aria-labelledby="about-title">
      <div className="studio-pin-stage">
        <div className="section-shell">
        <div className="studio-heading">
          <div>
            <h2 className="section-title" id="about-title">About</h2>
            <p className="section-title studio-title">Independent roots. <br />Whole-stack thinking.</p>
          </div>
          <div className="studio-story">
            <p>
              We&apos;re <strong>Nub Coders</strong>, an independent software organization
              founded by <strong>Ankit Kumar</strong>. We turn complex problems into
              clear, reliable systems and stay close to every layer we build.
            </p>
            <p>
              From the interface to the infrastructure: containerized applications,
              self-hosted email, automated TLS, and tools that make a developer&apos;s
              day a little easier. Real software, with ownership built in.
            </p>
            <a className="text-link" href="https://github.com/nub-coders" target="_blank" rel="noopener noreferrer">
              Meet us through our code
            </a>
          </div>
        </div>
        <div className="studio-principles">
          {principles.map((principle, index) => (
            <article className="studio-principle" key={principle.num}>
              <span className="studio-principle-rule" aria-hidden="true" />
              <div className="studio-principle-symbol">
                <PrincipleSymbol index={index} />
                <span aria-hidden="true">{principle.num}</span>
              </div>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
