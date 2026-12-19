import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders the hero heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Spib = Spitfire" })
    ).toBeInTheDocument();
  });

  it("renders the navbar", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: "About Me" })).toBeInTheDocument();
  });

  it("renders the Spib image", () => {
    render(<Home />);

    expect(
      screen.getByTitle("Spitfire by wildberry-poptart")
    ).toHaveAttribute("src", "/SpibBounce.gif");
  });

  it("renders all three cards", () => {
    render(<Home />);

    expect(screen.getByText("Looking for the old page?")).toBeInTheDocument();
    expect(screen.getByText("Who am I?")).toBeInTheDocument();
    expect(screen.getByText("Buy me a coffee!")).toBeInTheDocument();
  });

  it("links the cards to the correct pages", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /Looking for the old page\?/ })
    ).toHaveAttribute("href", "infiniteSpitfire");
    expect(screen.getByRole("link", { name: /Who am I\?/ })).toHaveAttribute(
      "href",
      "aboutMe"
    );
    expect(
      screen.getByRole("link", { name: /Buy me a coffee!/ })
    ).toHaveAttribute("href", "https://ko-fi.com/simplesample");
  });
});