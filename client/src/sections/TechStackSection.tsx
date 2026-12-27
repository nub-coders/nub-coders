import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, scheduleScrollTriggerRefresh, MOTION_EASE, MOTION_EASE_SOFT } from "@/lib/gsap";
import { techCategories, getTechLink } from "@/data/techStack";
import "./work.css";

const categoryNotes: Record<string, string> = {
  Frontend: "Interfaces & experiences",
  Backend: "Services & application logic",
  Database: "Storage & caching",
  DevOps: "Infrastructure & delivery",
};

export default function TechStackSection() {
  const root = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const activeTitleRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.from(".expertise-heading > *", {
      y: 24,
      autoAlpha: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: MOTION_EASE,
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".expertise-heading",
        start: "top 85%",
        toggleActions: "play none none none",
        fastScrollEnd: true,
      },
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = root.current;
      if (!section) return;
      section.dataset.pinned = "true";

      const rows = gsap.utils.toArray<HTMLElement>(".expertise-category");
      const segFills = gsap.utils.toArray<HTMLElement>(".expertise-rail-seg-fill");

      if (segFills.length) gsap.set(segFills, { scaleX: 0 });
      rows.forEach((row, i) => {
        if (i === 0) {
          gsap.set(row, { autoAlpha: 1, y: 0 });
        } else {
          gsap.set(row, { autoAlpha: 0, y: 32 });
          const pills = row.querySelectorAll(".expertise-tech-list li");
          if (pills.length) gsap.set(pills, { y: 10, scale: 0.96, autoAlpha: 0 });
        }
      });

      if (counterRef.current) counterRef.current.textContent = `01 / 0${rows.length}`;
      if (activeTitleRef.current) activeTitleRef.current.textContent = techCategories[0]?.title ?? "";

      const scrubTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".expertise-pin-stage",
          start: "top top",
          end: "+=220%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            const idx = Math.min(rows.length - 1, Math.floor(self.progress * rows.length));
            if (counterRef.current) counterRef.current.textContent = `0${idx + 1} / 0${rows.length}`;
            if (activeTitleRef.current) activeTitleRef.current.textContent = techCategories[idx]?.title ?? "";
          },
        },
      });

      scrubTimeline.fromTo(
        ".expertise-braces",
        { y: -10 },
        { y: 10, duration: 1, ease: "none" },
        0,
      );

      segFills.forEach((fill, i) => {
        scrubTimeline.to(fill, { scaleX: 1, duration: 0.25, ease: "none" }, i * 0.25);
      });

      for (let i = 0; i < rows.length - 1; i++) {
        const boundary = (i + 1) * 0.25;
        scrubTimeline.to(
          rows[i],
          { y: -28, autoAlpha: 0, duration: 0.08, ease: "power2.inOut" },
          boundary - 0.05,
        );
        scrubTimeline.to(
          rows[i + 1],
          { y: 0, autoAlpha: 1, duration: 0.1, ease: "power2.out" },
          boundary - 0.01,
        );
        const pills = rows[i + 1].querySelectorAll(".expertise-tech-list li");
        if (pills.length) {
          scrubTimeline.to(
            pills,
            { y: 0, scale: 1, autoAlpha: 1, stagger: 0.012, duration: 0.07, ease: "power2.out" },
            boundary,
          );
        }
      }

      scheduleScrollTriggerRefresh();

      return () => {
        delete section.dataset.pinned;
        scheduleScrollTriggerRefresh();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(
        ".expertise-braces",
        { y: -12 },
        {
          y: 12,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      const rows = gsap.utils.toArray<HTMLElement>(".expertise-category");
      for (const row of rows) {
        const rowTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            toggleActions: "play none none none",
            fastScrollEnd: true,
          },
        });

        rowTimeline.from(row, {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
          ease: MOTION_EASE,
          clearProps: "transform",
        });

        const pills = row.querySelectorAll(".expertise-tech-list li");
        if (pills.length) {
          rowTimeline.from(
            pills,
            {
              y: 10,
              scale: 0.96,
              autoAlpha: 0,
              duration: 0.42,
              stagger: 0.035,
              ease: MOTION_EASE_SOFT,
              clearProps: "transform",
            },
            "<0.12",
          );
        }
      }
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="tech" className="expertise-section" aria-labelledby="tech-title">
      <div className="expertise-pin-stage">
        <div className="section-shell expertise-layout">
          <header className="expertise-heading">
            <h2 className="section-title" id="tech-title">Stack</h2>
            <p className="section-intro expertise-intro">
              The right tools for the work in front of us. From the first interface to the infrastructure behind it.
            </p>
            <div className="expertise-footnote">
              <span className="expertise-braces" aria-hidden="true">&#123;&nbsp;&#125;</span>
              <span>Built to work.<br />Designed to last.</span>
            </div>
            <div className="expertise-rail" aria-hidden="true">
              <div className="expertise-rail-meta">
                <span ref={counterRef} className="expertise-rail-counter">01 / 0{techCategories.length}</span>
                <span ref={activeTitleRef} className="expertise-rail-active">{techCategories[0]?.title}</span>
              </div>
              <div className="expertise-rail-segs">
                {techCategories.map((category) => (
                  <div className="expertise-rail-seg" key={category.title}>
                    <div className="expertise-rail-seg-fill" />
                  </div>
                ))}
              </div>
            </div>
          </header>

          <ol className="expertise-categories">
          {techCategories.map((category, index) => (
            <li key={category.title} className="expertise-category">
              <div className="expertise-category-heading">
                <span className="expertise-number" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{category.title}</h3>
                  <p>{categoryNotes[category.title]}</p>
                </div>
              </div>
              <ul className="expertise-tech-list" aria-label={`${category.title} technologies`}>
                {category.pills.map((technology) => {
                  const techLink = getTechLink(technology);

                  return (
                    <li key={technology}>
                      {techLink ? (
                        <a
                          href={techLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open the official website for ${techLink.label}`}
                        >
                          <span>{technology}</span>

                        </a>
                      ) : <span className="expertise-tech-name">{technology}</span>}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
