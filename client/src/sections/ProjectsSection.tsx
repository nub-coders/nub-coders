import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, prepStrokeDraw, scheduleScrollTriggerRefresh, MOTION_EASE, MOTION_EASE_SOFT } from "@/lib/gsap";
import { projects } from "@/data/projects";
import { getTechLink } from "@/data/techStack";
import type { ProjectSignature } from "@/data/types";
import "./work.css";

const productDetails: Record<ProjectSignature, { category: string }> = {
  terminal: { category: "Application hosting" },
  mail: { category: "Business email" },
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  const stepLabelRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.from(".work-heading > *", {
      y: 26,
      autoAlpha: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: MOTION_EASE,
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".work-heading",
        start: "top 86%",
        toggleActions: "play none none none",
        fastScrollEnd: true,
      },
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = root.current;
      if (!section) return;
      section.dataset.pinned = "true";

      const cards = gsap.utils.toArray<HTMLElement>(".work-card");
      const railItems = gsap.utils.toArray<HTMLElement>(".work-rail-item");
      const bars = gsap.utils.toArray<SVGRectElement>(".work-rail-bar");
      const trendPaths = prepStrokeDraw(
        gsap.utils.toArray<SVGPathElement>(".work-rail-trend"),
      );

      gsap.set(".work-rail-progress-fill", { scaleX: 0 });
      if (bars.length) {
        gsap.set(bars, { scaleY: 0, transformOrigin: "bottom center" });
      }
      railItems.forEach((item, i) => {
        item.dataset.active = i === 0 ? "true" : "false";
      });
      if (stepLabelRef.current) {
        stepLabelRef.current.textContent = "01 / 02";
      }

      if (cards[0]) gsap.set(cards[0], { autoAlpha: 1, y: 0 });
      if (cards[1]) {
        gsap.set(cards[1], { autoAlpha: 0, y: 40 });
        const secondHighlights = cards[1].querySelectorAll(".work-highlights li");
        if (secondHighlights.length) gsap.set(secondHighlights, { autoAlpha: 0, y: 10 });
        const secondTags = cards[1].querySelectorAll(".work-tags li");
        if (secondTags.length) gsap.set(secondTags, { autoAlpha: 0, y: 10 });
      }

      const scrubTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-pin-stage",
          start: "top top",
          end: "+=160%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 3,
          onUpdate: (self) => {
            const idx = self.progress >= 0.48 ? 1 : 0;
            railItems.forEach((item, i) => {
              item.dataset.active = i === idx ? "true" : "false";
            });
            if (stepLabelRef.current) {
              stepLabelRef.current.textContent = `0${idx + 1} / 02`;
            }
          },
        },
      });

      scrubTimeline.to(
        ".work-rail-progress-fill",
        { scaleX: 1, duration: 1, ease: "none" },
        0,
      );

      if (bars.length) {
        scrubTimeline.to(
          bars,
          { scaleY: 1, stagger: 0.1, duration: 0.28, ease: "power2.out" },
          0,
        );
      }

      if (trendPaths.length) {
        scrubTimeline.to(
          trendPaths,
          { strokeDashoffset: 0, duration: 0.9, ease: "none" },
          0.05,
        );
      }

      if (cards[0]) {
        scrubTimeline.to(
          cards[0],
          { y: -36, autoAlpha: 0, duration: 0.2, ease: "power2.inOut" },
          0.36,
        );
      }

      if (cards[1]) {
        scrubTimeline.to(
          cards[1],
          { y: 0, autoAlpha: 1, duration: 0.24, ease: "power2.out" },
          0.44,
        );
        const secondHighlights = cards[1].querySelectorAll(".work-highlights li");
        if (secondHighlights.length) {
          scrubTimeline.to(
            secondHighlights,
            { y: 0, autoAlpha: 1, stagger: 0.03, duration: 0.14, ease: "power2.out" },
            0.52,
          );
        }
        const secondTags = cards[1].querySelectorAll(".work-tags li");
        if (secondTags.length) {
          scrubTimeline.to(
            secondTags,
            { y: 0, autoAlpha: 1, stagger: 0.03, duration: 0.14, ease: "power2.out" },
            0.56,
          );
        }
      }

      // Hold the final frame so Postnuva remains settled before unpinning.
      scrubTimeline.to({}, { duration: 0.32 }, 0.68);

      scheduleScrollTriggerRefresh();

      return () => {
        delete section.dataset.pinned;
        scheduleScrollTriggerRefresh();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".work-card");
      for (const card of cards) {
        const cardTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            toggleActions: "play none none none",
            fastScrollEnd: true,
          },
        });

        cardTimeline.from(card, {
          y: 36,
          autoAlpha: 0,
          clipPath: "inset(6% 0% 0% 0%)",
          duration: 0.8,
          ease: MOTION_EASE,
          clearProps: "transform,clipPath",
        });

        const highlights = card.querySelectorAll(".work-highlights li");
        if (highlights.length) {
          cardTimeline.from(
            highlights,
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.4,
              stagger: 0.04,
              ease: MOTION_EASE_SOFT,
              clearProps: "transform",
            },
            "<0.15",
          );
        }

        const tags = card.querySelectorAll(".work-tags li");
        if (tags.length) {
          cardTimeline.from(
            tags,
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.4,
              stagger: 0.04,
              ease: MOTION_EASE_SOFT,
              clearProps: "transform",
            },
            "<0.15",
          );
        }
      }
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="work" className="work-section section-shell" aria-labelledby="work-title">
      <div className="work-pin-stage">
        <header className="work-heading">
          <div>
            <h2 className="section-title" id="work-title">Our Work</h2>
          </div>
          <p className="section-intro work-intro">
            Useful software, built from the ground up. A selection of the tools we make, ship, and keep improving.
          </p>
        </header>

        <div className="work-stage-body">
          <aside className="work-rail" aria-hidden="true">
            <div className="work-rail-head">
              <span>Index</span>
              <span ref={stepLabelRef}>01 / 02</span>
            </div>
            <div className="work-rail-progress-track">
              <div className="work-rail-progress-fill" />
            </div>
            <div className="work-rail-list">
              {projects.map((project, index) => (
                <div
                  className="work-rail-item"
                  key={project.idx}
                  data-rail-index={index}
                  data-active={index === 0 ? "true" : "false"}
                >
                  <span className="work-rail-idx">/{project.idx}</span>
                  <div className="work-rail-copy">
                    <strong>{project.name}</strong>
                    <span>{productDetails[project.signature].category}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="work-rail-chart-wrap">
              <span className="work-rail-chart-label">Systems track record</span>
              <svg className="work-rail-chart" viewBox="0 0 240 84" fill="none">
                <line x1="8" y1="74" x2="232" y2="74" stroke="var(--line)" strokeWidth="1" />
                <rect className="work-rail-bar" x="16" y="50" width="22" height="24" rx="2" fill="var(--edge)" opacity="0.45" />
                <rect className="work-rail-bar" x="52" y="42" width="22" height="32" rx="2" fill="var(--edge)" opacity="0.55" />
                <rect className="work-rail-bar" x="88" y="34" width="22" height="40" rx="2" fill="var(--edge)" opacity="0.65" />
                <rect className="work-rail-bar" x="124" y="28" width="22" height="46" rx="2" fill="var(--edge)" opacity="0.75" />
                <rect className="work-rail-bar" x="160" y="18" width="22" height="56" rx="2" fill="var(--edge)" opacity="0.88" />
                <rect className="work-rail-bar" x="196" y="10" width="22" height="64" rx="2" fill="var(--primary)" opacity="0.92" />
                <path className="work-rail-trend" d="M27 52 L63 44 L99 35 L135 28 L171 19 L207 10" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </aside>

          <div className="work-grid">
        {projects.map((project) => {
          const details = productDetails[project.signature];

          return (
            <article
              className="work-card"
              key={project.idx}
              onMouseMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
                event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.setProperty("--spot-x", "50%");
                event.currentTarget.style.setProperty("--spot-y", "50%");
              }}
            >
              <div className="work-card-header">
                <p className="work-category">
                  <span className="work-status" data-live={project.liveUrl ? "true" : "false"}>{project.status}</span>
                  <span>{details.category}</span>
                  <span className="work-index" aria-hidden="true">/{project.idx}</span>
                </p>
                <h3 className="work-project-title">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  ) : project.name}
                </h3>
                <p className="work-summary">{project.summary}</p>
                <dl className="work-specs">
                  {project.specs.map((spec) => (
                    <div className="work-spec-row" key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                {project.liveUrl && (
                  <div className="work-actions">
                    <a
                      className="work-live-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live app`}
                    >
                      Open live app <ArrowIcon />
                    </a>
                  </div>
                )}
              </div>

              <div className="work-card-body">
                <p className="work-description">{project.desc}</p>

                <ul className="work-highlights" aria-label={`${project.name} key capabilities`}>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <ul className="work-tags" aria-label={`${project.name} technologies`}>
                  {project.tags.map((tag) => {
                    const techLink = getTechLink(tag);

                    return (
                      <li key={tag}>
                        {techLink ? (
                          <a
                            href={techLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open the official website for ${techLink.label}`}
                          >
                            {tag}
                          </a>
                        ) : <span>{tag}</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          );
        })}
          </div>
        </div>
      </div>
    </section>
  );
}
