import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ProjectsSection from "@/sections/ProjectsSection";

describe("ProjectsSection", () => {
  test("shows only App Orbit and Postnuva and links only the published app", () => {
    render(<ProjectsSection />);
    expect(screen.getAllByRole("heading", { level: 3 }).map(h => h.textContent))
      .toEqual(["App Orbit", "Postnuva"]);
    expect(screen.queryByRole("link", { name: /App Orbit/ })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open Postnuva live app" }))
      .toHaveAttribute("href", "https://postnuva.com");
  });

  test("renders project descriptions and technology links without playground diagrams", () => {
    render(<ProjectsSection />);
    expect(screen.queryByRole("group", { name: /playground/i })).not.toBeInTheDocument();
    expect(screen.getByText(/Node\.js apps on a single Linux server/)).toBeInTheDocument();
    expect(screen.getByText(/Create team mailboxes on your own domain/)).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "App Orbit technologies" })).getByText("Go")).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Postnuva technologies" })).getByText("SMTP")).toBeInTheDocument();
  });
});
