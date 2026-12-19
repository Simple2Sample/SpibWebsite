import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "@/components/mainPage/hero";

describe("Hero", () => {
  it("renders the heading and lead text", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Spib = Spitfire" })
    ).toBeInTheDocument();
    expect(screen.getByText(/No one truly knows the origin/)).toBeInTheDocument();
  });

  it("links to the infiniteSpitfire page", () => {
    render(<Hero />);

    const link = screen.getByRole("link", { name: "I want Spib pics" });
    expect(link).toHaveAttribute("href", "infiniteSpitfire");
  });

  it("links to the fandom page in a new tab", () => {
    render(<Hero />);

    const link = screen.getByRole("link", { name: "Who is Spitfire?" });
    expect(link).toHaveAttribute("href", "https://mlp.fandom.com/wiki/Spitfire");
    expect(link).toHaveAttribute("target", "_blank");
  });
});