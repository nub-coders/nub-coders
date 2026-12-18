import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import Nav from "@/sections/Nav";

// jsdom ships no IntersectionObserver, and the scroll-spy effect constructs one.
// The stub keeps the callback so tests can drive "section came into view".
let observerCallback: IntersectionObserverCallback | null = null;

class CapturingObserver {
  constructor(callback: IntersectionObserverCallback) {
    observerCallback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

/** Fire the scroll-spy callback as if `id`'s section had scrolled into view. */
function scrollIntoView(id: string) {
  const target = document.getElementById(id);
  observerCallback?.(
    [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
    {} as IntersectionObserver,
  );
}

beforeEach(() => {
  observerCallback = null;
  vi.stubGlobal("IntersectionObserver", CapturingObserver);
});

// Mirrors the real page order in pages/Home.tsx: Nav is a sibling of both the
// main landmark and the footer, never a descendant of either.
function renderNav() {
  return render(
    <>
      <Nav />
      <main id="main">
        <a href="#somewhere">link behind the overlay</a>
        <section id="work" />
        <section id="about" />
        <section id="tech" />
        <section id="contact" />
      </main>
      <footer>
        <a href="#elsewhere">footer link</a>
      </footer>
    </>,
  );
}

const openMenu = async (user: ReturnType<typeof userEvent.setup>) => {
  const toggle = screen.getByRole("button", { name: "Open navigation menu" });
  await user.click(toggle);
  return screen.getByRole("button", { name: "Close navigation menu" });
};

describe("Nav mobile menu", () => {
  test("closes on Escape and hands focus back to the toggle", async () => {
    const user = userEvent.setup();
    renderNav();

    const toggle = await openMenu(user);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    // Move focus off the toggle first, otherwise the assertion below would pass
    // trivially: clicking the button already left focus on it.
    await user.tab();
    expect(toggle).not.toHaveFocus();

    await user.keyboard("{Escape}");

    const reopened = screen.getByRole("button", { name: "Open navigation menu" });
    expect(reopened).toHaveAttribute("aria-expanded", "false");
    // Without this, focus would be left on a control that no longer exists in
    // its previous state and the user would restart from the top of the page.
    expect(reopened).toHaveFocus();
  });

  test("makes the page behind the overlay inert while open", async () => {
    const user = userEvent.setup();
    renderNav();

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    expect(main).not.toHaveAttribute("inert");
    expect(footer).not.toHaveAttribute("inert");

    await openMenu(user);

    // The overlay covers the viewport, so content behind it must leave the tab
    // order — otherwise focus lands on links the user cannot see.
    expect(main).toHaveAttribute("inert");
    expect(footer).toHaveAttribute("inert");
    expect(document.body).toHaveClass("menu-open");

    await user.keyboard("{Escape}");

    expect(main).not.toHaveAttribute("inert");
    expect(footer).not.toHaveAttribute("inert");
    expect(document.body).not.toHaveClass("menu-open");
  });

  test("closes when a nav link is chosen", async () => {
    const user = userEvent.setup();
    renderNav();

    await openMenu(user);
    await user.click(screen.getByRole("link", { name: "work" }));

    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(document.getElementById("main")).not.toHaveAttribute("inert");
  });

  test("moves focus into the menu and wraps keyboard focus within the header", async () => {
    const user = userEvent.setup();
    renderNav();
    const toggle = await openMenu(user);
    expect(screen.getByRole("link", { name: "work" })).toHaveFocus();

    toggle.focus();
    await user.tab();
    const brand = screen.getByRole("link", { name: "nub-coders, back to top" });
    expect(brand).toHaveFocus();
    await user.tab({ shift: true });
    expect(toggle).toHaveFocus();
    await user.keyboard("{Escape}");
  });

  test("unlocks the page and moves focus to a visible control on desktop resize", async () => {
    const originalWidth = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 375 });
    try {
      const user = userEvent.setup();
      renderNav();
      await openMenu(user);
      expect(document.body.style.overflow).toBe("hidden");

      act(() => {
        Object.defineProperty(window, "innerWidth", { configurable: true, value: 1024 });
        window.dispatchEvent(new Event("resize"));
      });

      expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
      expect(document.getElementById("main")).not.toHaveAttribute("inert");
      expect(document.body).not.toHaveClass("menu-open");
      expect(document.body.style.overflow).not.toBe("hidden");
      expect(screen.getByRole("link", { name: "nub-coders, back to top" })).toHaveFocus();
    } finally {
      Object.defineProperty(window, "innerWidth", { configurable: true, value: originalWidth });
    }
  });

  test("cleans up page locking when the open menu unmounts", async () => {
    const user = userEvent.setup();
    const { unmount } = renderNav();
    await openMenu(user);
    unmount();
    expect(document.body).not.toHaveClass("menu-open");
    expect(document.body.style.overflow).not.toBe("hidden");
  });
});

describe("Nav links", () => {
  test("points the logo at the main landmark rather than a bare fragment", () => {
    renderNav();

    // href="#" left a stray "#" in the URL and moved focus nowhere.
    const logo = screen.getByRole("link", { name: "nub-coders, back to top" });
    expect(logo).toHaveAttribute("href", "#main");
  });

  test("marks the section in view with aria-current=location", async () => {
    renderNav();

    const work = screen.getByRole("link", { name: "work" });
    expect(work).not.toHaveAttribute("aria-current");

    await act(async () => scrollIntoView("work"));

    // "location" is the current spot within this page; "true" was generic and
    // "page" would have claimed a different page in a set.
    expect(work).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "about" })).not.toHaveAttribute("aria-current");
  });

  test("moves the marker as a different section comes into view", async () => {
    renderNav();

    await act(async () => scrollIntoView("about"));
    expect(screen.getByRole("link", { name: "about" })).toHaveAttribute("aria-current", "location");

    await act(async () => scrollIntoView("contact"));
    expect(screen.getByRole("link", { name: "about" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "contact" })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("renders section links in page order with line bars on the first three items", () => {
    renderNav();

    const navLinks = screen
      .getAllByRole("link")
      .filter((link) => link.closest("#nav-menu"));
    expect(navLinks.map((link) => link.textContent)).toEqual([
      "work",
      "about",
      "stack",
      "contact",
    ]);

    for (const name of ["work", "about", "stack"]) {
      const bar = screen.getByRole("link", { name }).querySelector(".header-line-bar");
      expect(bar).toHaveAttribute("aria-hidden", "true");
    }

    const contact = screen.getByRole("link", { name: "contact" });
    expect(contact.querySelector(".header-line-bar")).toBeNull();
  });

  test("tracks the visible section deterministically top-to-bottom from layout positions", () => {
    const origScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");
    const origInnerHeight = Object.getOwnPropertyDescriptor(window, "innerHeight");
    const origScrollHeight = Object.getOwnPropertyDescriptor(document.documentElement, "scrollHeight");
    let currentScrollY = 0;

    Object.defineProperty(window, "scrollY", { configurable: true, get: () => currentScrollY });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 900 });
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 3200 });

    const offsets: Record<string, number> = {
      work: 480,
      about: 1200,
      tech: 1850,
      contact: 2500,
    };

    try {
      const { container } = renderNav();
      for (const [id, offsetTop] of Object.entries(offsets)) {
        const el = container.querySelector<HTMLElement>(`#${id}`)!;
        vi.spyOn(el, "getBoundingClientRect").mockImplementation(
          () => ({ top: offsetTop - currentScrollY, height: 600 } as DOMRect),
        );
      }

      // Upper hero/work region selects first bar ("work")
      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });
      expect(screen.getByRole("link", { name: "work" })).toHaveAttribute("aria-current", "location");

      // Entering About moves highlight monotonically down to second bar ("about")
      currentScrollY = 950;
      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });
      expect(screen.getByRole("link", { name: "about" })).toHaveAttribute("aria-current", "location");

      // Entering Stack moves highlight down to third bar ("stack")
      currentScrollY = 1600;
      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });
      expect(screen.getByRole("link", { name: "stack" })).toHaveAttribute("aria-current", "location");

      // Near page bottom activates "contact"
      currentScrollY = 2300;
      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });
      expect(screen.getByRole("link", { name: "contact" })).toHaveAttribute("aria-current", "location");

      // Scrolling back up into upper section returns highlight cleanly to "work"
      currentScrollY = 200;
      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });
      expect(screen.getByRole("link", { name: "work" })).toHaveAttribute("aria-current", "location");
    } finally {
      vi.restoreAllMocks();
      if (origScrollY) Object.defineProperty(window, "scrollY", origScrollY);
      else Reflect.deleteProperty(window, "scrollY");
      if (origInnerHeight) Object.defineProperty(window, "innerHeight", origInnerHeight);
      else Reflect.deleteProperty(window, "innerHeight");
      if (origScrollHeight) Object.defineProperty(document.documentElement, "scrollHeight", origScrollHeight);
      else Reflect.deleteProperty(document.documentElement, "scrollHeight");
    }
  });

  test("stays hidden at top and bottom boundaries, reveals while scrolling mid-page, and hides after 1s", () => {
    const origScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");
    const origInnerHeight = Object.getOwnPropertyDescriptor(window, "innerHeight");
    const origScrollHeight = Object.getOwnPropertyDescriptor(document.documentElement, "scrollHeight");
    let currentScrollY = 0;

    Object.defineProperty(window, "scrollY", { configurable: true, get: () => currentScrollY });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 });
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 2400 });
    vi.useFakeTimers();

    try {
      renderNav();
      const nav = document.getElementById("nav")!;
      expect(nav).toHaveAttribute("data-scroll-visible", "false");

      // Attempting to scroll up at top of page must keep navigation hidden
      act(() => {
        window.dispatchEvent(new WheelEvent("wheel", { deltaY: -40 }));
        window.dispatchEvent(new Event("scroll"));
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "false");

      // Scrolling mid-page reveals navigation for 1s
      currentScrollY = 400;
      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "true");

      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "true");

      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "false");

      // Attempting to scroll down at the very bottom (scrollY >= maxScroll - 2) must stay hidden
      currentScrollY = 1600;
      act(() => {
        window.dispatchEvent(new WheelEvent("wheel", { deltaY: 40 }));
        window.dispatchEvent(new Event("scroll"));
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "false");

      // Scrolling back up away from bottom reveals navigation and hover keeps it open
      currentScrollY = 1200;
      act(() => {
        window.dispatchEvent(new Event("scroll"));
        fireEvent.mouseEnter(nav);
        vi.advanceTimersByTime(1500);
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "true");

      act(() => {
        fireEvent.mouseLeave(nav);
        vi.advanceTimersByTime(1050);
      });
      expect(nav).toHaveAttribute("data-scroll-visible", "false");
    } finally {
      vi.useRealTimers();
      if (origScrollY) Object.defineProperty(window, "scrollY", origScrollY);
      else Reflect.deleteProperty(window, "scrollY");
      if (origInnerHeight) Object.defineProperty(window, "innerHeight", origInnerHeight);
      else Reflect.deleteProperty(window, "innerHeight");
      if (origScrollHeight) Object.defineProperty(document.documentElement, "scrollHeight", origScrollHeight);
      else Reflect.deleteProperty(document.documentElement, "scrollHeight");
    }
  });
});
