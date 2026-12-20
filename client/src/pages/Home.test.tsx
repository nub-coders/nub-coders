import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";
import { projects } from "@/data/projects";

describe("redesigned home", () => {
  test("renders the hero heading and skip link without redundant hero CTA buttons", () => {
    render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Built with care.");
    const skipHref = screen.getByRole("link", { name: "Skip to content" }).getAttribute("href");
    expect(skipHref).toBe("#main");
    expect(document.getElementById(skipHref!.slice(1))).not.toBeNull();
    expect(screen.queryByRole("link", { name: /explore our work/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /let[’']s talk/i })).not.toBeInTheDocument();
  });

  test("renders the work before the studio and links published apps", () => {
    render(<Home />);
    const work = screen.getByRole("region", { name: "Our Work" });
    const about = screen.getByRole("region", { name: "About" });
    expect(work.compareDocumentPosition(about) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    for (const project of projects) {
      if (!project.liveUrl) continue;
      const titleLink = within(work).getByRole("link", { name: project.name });
      expect(titleLink).toHaveAttribute("href", project.liveUrl);
      expect(titleLink).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  test("does not hide content behind scroll reveal or keep playground controls", () => {
    const { container } = render(<Home />);
    expect(container.querySelector(".reveal")).toBeNull();
    expect(screen.getByRole("button", { name: /send message/i })).toBeEnabled();
  });

  test("omits SVG playground diagrams and motion controls across Hero and Work sections", () => {
    render(<Home />);
    expect(screen.queryByRole("button", { name: /pause motion|play motion|^reset$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: /playground/i })).not.toBeInTheDocument();
  });

  test("keeps the header wordmark text-only and renders the custom inline NC mark in the hero", () => {
    render(<Home />);
    const brandLinks = screen.getAllByRole("link", { name: /back to top/i })
      .filter((link) => /nub.coders/i.test(link.getAttribute("aria-label") ?? ""));
    expect(brandLinks).toHaveLength(1);
    expect(brandLinks[0]).toHaveAttribute("href", "#main");
    expect(brandLinks[0]).toHaveTextContent("Nub Coders.");
    expect(brandLinks[0].querySelector("img")).toBeNull();

    const heroSection = document.querySelector(".landing-hero");
    expect(heroSection?.querySelector("img")).toBeNull();

    const heroMark = document.querySelector<SVGSVGElement>(".landing-hero-nc");
    expect(heroMark).not.toBeNull();
    expect(heroMark?.closest(".landing-hero-mark-wrap")).toHaveAttribute("aria-hidden", "true");
    expect(heroMark).toHaveAttribute("viewBox", "0 0 364 208");
    expect(heroMark?.querySelector(".landing-hero-nc-n")).toHaveAttribute("fill", "url(#hero-nc-n-grad)");
    expect(heroMark?.querySelector(".landing-hero-nc-c")).toHaveAttribute("fill", "url(#hero-nc-c-grad)");
    const gradientStops = heroMark?.querySelectorAll("stop");
    expect(Array.from(gradientStops ?? []).map((stop) => stop.getAttribute("stop-color")))
      .toEqual(Array(6).fill("var(--primary)"));
  });
});

describe("redesigned not-found page", () => {
  test("has an accessible heading and a working home route", () => {
    render(<NotFound />);
    expect(screen.getByRole("main")).toHaveAccessibleName("Page not found.");
    expect(screen.getByRole("link", { name: /back home/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /get in touch/i })).toHaveAttribute("href", "mailto:dev@nubcoders.com");
    expect(screen.getByRole("link", { name: "Nub Coders home" }).querySelector("img"))
      .toHaveAttribute("src", "/logo.svg?v=traditional");
  });
});
