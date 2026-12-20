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

  test("renders status badges, key capabilities, and technical specs for both products", () => {
    render(<ProjectsSection />);
    expect(screen.getByText("In Development")).toBeInTheDocument();
    expect(screen.getByText("Live Product")).toBeInTheDocument();
    expect(screen.getByText("Single Linux host")).toBeInTheDocument();
    expect(screen.getByText("SMTP · IMAP · POP3")).toBeInTheDocument();
    expect(
      within(screen.getByRole("list", { name: "App Orbit key capabilities" })).getAllByRole("listitem"),
    ).toHaveLength(3);
    expect(
      within(screen.getByRole("list", { name: "Postnuva key capabilities" })).getAllByRole("listitem"),
    ).toHaveLength(3);
  });
});
