import "./landing.css";

export default function HeroSection() {
  return (
    <section className="landing-hero" aria-labelledby="landing-title">
      <div className="section-shell">
        <div className="landing-hero-grid">
          <div className="landing-copy">
            <h1 id="landing-title" className="landing-title">
              <span className="landing-title-line">Built with care.</span>{" "}
              <span className="landing-title-line">Made to scale.</span>
            </h1>
            <p className="landing-description">
              Nub Coders builds self-hosted infrastructure, developer tools, and open-source systems.
            </p>
            <div className="landing-actions">
              <a href="#work" className="button button-primary landing-primary">
                <span>Explore our work</span>
                <span className="button-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2.5L15.5 6L9 9.5L2.5 6L9 2.5ZM2.5 9.5L9 13L15.5 9.5M2.5 13L9 16.5L15.5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <a href="#contact" className="button button-secondary landing-secondary">
                <span>Let’s talk</span>
                <span className="button-icon" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 18 18" fill="none">
                    <path d="M3 4.5C3 3.67 3.67 3 4.5 3H13.5C14.33 3 15 3.67 15 4.5V11C15 11.83 14.33 12.5 13.5 12.5H7L3.5 15.5V12.5H4.5C3.67 12.5 3 11.83 3 11V4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div className="landing-hero-mark-wrap">
            <svg
              className="landing-hero-nc"
              viewBox="0 0 364 208"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="hero-nc-n-grad" x1="0" y1="0" x2="0" y2="208" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFD859" />
                  <stop offset="52%" stopColor="#F8B60A" />
                  <stop offset="100%" stopColor="#D98E04" />
                </linearGradient>
                <linearGradient id="hero-nc-c-grad" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFEA8A" />
                  <stop offset="56%" stopColor="#FCC924" />
                  <stop offset="100%" stopColor="#E4A308" />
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
    </section>
  );
}
