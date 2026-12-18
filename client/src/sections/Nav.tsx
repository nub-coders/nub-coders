import { useCallback, useEffect, useRef, useState } from "react";
import "./landing.css";

const NAV_LINKS = [
  { id: "work", label: "work" },
  { id: "about", label: "about" },
  { id: "tech", label: "stack" },
  { id: "contact", label: "contact" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [navVisible, setNavVisible] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const navEngagedRef = useRef(false);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(
    (delay = 1000) => {
      clearHideTimer();
      if (navEngagedRef.current) return;
      hideTimerRef.current = window.setTimeout(() => {
        hideTimerRef.current = null;
        setNavVisible(false);
      }, delay);
    },
    [clearHideTimer],
  );

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const y = window.scrollY;
      if (y <= 0 || (maxScroll > 0 && y >= maxScroll - 2)) return;
      setNavVisible(true);
      scheduleHide(1000);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearHideTimer();
    };
  }, [clearHideTimer, scheduleHide]);

  useEffect(() => {
    // Keep this breakpoint in sync with landing.css. A hidden mobile panel
    // must never leave the desktop page inert or its scroll locked.
    const onResize = () => {
      if (window.innerWidth < 800) return;
      if (wasOpen.current) returnFocusRef.current = brandRef.current;
      setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const hasLayout = () =>
      sections.some((section) => section.getBoundingClientRect().height > 0);

    const syncActive = () => {
      if (!hasLayout()) return;
      const triggerY = window.innerHeight * 0.4;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      if (maxScroll > 0 && window.scrollY >= maxScroll - 24) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= triggerY) {
          current = section.id;
        }
      }
      setActive(current);
    };

    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive, { passive: true });

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (hasLayout()) {
            syncActive();
            return;
          }
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
      );
      sections.forEach((section) => observer?.observe(section));
    }

    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current) {
        (returnFocusRef.current ?? toggleRef.current)?.focus({ preventScroll: true });
      }
      wasOpen.current = false;
      returnFocusRef.current = null;
      return;
    }

    const behind = [
      document.getElementById("main"),
      document.querySelector("footer"),
      document.querySelector(".skip-link"),
    ].filter((el): el is HTMLElement => Boolean(el));
    const alreadyInert = new Set(behind.filter((el) => el.hasAttribute("inert")));
    const previousOverflow = document.body.style.overflow;
    const alreadyLocked = document.body.classList.contains("menu-open");

    wasOpen.current = true;
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
    behind.forEach((el) => el.setAttribute("inert", ""));
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const controls = headerRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      const outsideHeader = !headerRef.current?.contains(document.activeElement);

      if (event.shiftKey && (document.activeElement === first || outsideHeader)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || outsideHeader)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (!alreadyLocked) document.body.classList.remove("menu-open");
      document.body.style.overflow = previousOverflow;
      behind.forEach((el) => {
        if (!alreadyInert.has(el)) el.removeAttribute("inert");
      });
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={headerRef} className="header-root">
      <div className="section-shell header-inner">
        <a
          ref={brandRef}
          href="#main"
          className="header-brand"
          aria-label="nub-coders, back to top"
          onClick={closeMenu}
        >
          <span>Nub Coders<span className="header-brand-period">.</span></span>
        </a>

        <nav
          ref={menuRef}
          id="nav"
          className={`header-navigation${menuOpen ? " header-navigation-open" : ""}`}
          aria-label="Main navigation"
          data-scroll-visible={navVisible ? "true" : "false"}
          onMouseEnter={() => {
            navEngagedRef.current = true;
            clearHideTimer();
            setNavVisible(true);
          }}
          onMouseLeave={() => {
            navEngagedRef.current = false;
            scheduleHide(1000);
          }}
          onFocus={() => {
            navEngagedRef.current = true;
            clearHideTimer();
            setNavVisible(true);
          }}
          onBlur={(event) => {
            if (menuRef.current?.contains(event.relatedTarget as Node | null)) return;
            navEngagedRef.current = false;
            scheduleHide(1000);
          }}
        >
          <ul id="nav-menu" className="header-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="header-link-item">
                <a
                  href={`#${link.id}`}
                  className={link.id === "contact" ? "header-contact" : "header-section-link"}
                  onClick={closeMenu}
                  aria-current={active === link.id ? "location" : undefined}
                >
                  {link.id !== "contact" && <span className="header-line-bar" aria-hidden="true" />}
                  <span className="header-link-text">{link.label}</span>
                  {link.id === "contact" && (
                    <span className="button-icon" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 18 18" fill="none">
                        <path d="M3 5.5C3 4.67 3.67 4 4.5 4H10.5C11.33 4 12 4.67 12 5.5V9.5C12 10.33 11.33 11 10.5 11H6L3.5 13V11H4.5C3.67 11 3 10.33 3 9.5V5.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                        <path d="M12 7.5H13.5C14.33 7.5 15 8.17 15 9V12.5C15 13.33 14.33 14 13.5 14H12.5V15.5L10.5 14H8.5C7.85 14 7.3 13.58 7.09 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <p className="header-menu-note">Thoughtful engineering.<br />From the ground up.</p>
        </nav>

        <button
          type="button"
          ref={toggleRef}
          className={`header-toggle${menuOpen ? " header-toggle-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="header-toggle-line" />
          <span className="header-toggle-line" />
        </button>
      </div>
    </header>
  );
}
