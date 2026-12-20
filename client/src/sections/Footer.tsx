import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, MOTION_EASE, MOTION_EASE_SOFT } from "@/lib/gsap";
import { contactLinks } from "@/data/contactLinks";
import { BRAND_LOGO_URL } from "@/lib/brand";
import "./contact.css";

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();
  const yearRange = `2023–${currentYear}`;

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: "top 95%",
        toggleActions: "play none none none",
        fastScrollEnd: true,
      },
    });

    timeline
      .from(".footer-top > *", {
        y: 20,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: MOTION_EASE_SOFT,
        clearProps: "transform",
      })
      .from(
        ".footer-wordmark",
        {
          y: 16,
          autoAlpha: 0,
          duration: 0.7,
          ease: MOTION_EASE,
          clearProps: "transform",
        },
        "<0.16",
      )
      .from(
        ".footer-brand-logo",
        {
          rotation: -12,
          scale: 0.88,
          duration: 0.75,
          ease: MOTION_EASE,
          clearProps: "transform",
        },
        "<",
      )
      .from(".footer-bottom", { autoAlpha: 0, duration: 0.5 }, "<0.18");
  }, { scope: root });

  return (
    <footer ref={root} className="footer-section">
      <div className="section-shell">
        <div className="footer-top">
          <div className="footer-about">
            <p className="footer-statement">Good software. <br />Built with care.</p>
            <p className="footer-description">
              Self-hosted infrastructure, developer platforms, and the tools that connect them.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Connect">
            <h3 className="footer-nav-title">Elsewhere</h3>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="footer-link"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-wordmark">
          <img className="footer-brand-logo" src={BRAND_LOGO_URL} alt="" width="48" height="48" />
          <span>Nub Coders</span>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">© {yearRange} Nub Coders, nubcoders.com</span>
        </div>
      </div>
    </footer>
  );
}
