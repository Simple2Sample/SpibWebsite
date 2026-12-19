import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import CardComponent from "@/components/mainPage/card";

describe("CardComponent", () => {
  const baseProps = {
    image: "/test.jpg",
    text: "Test card",
    linkToPage: "/somewhere",
    openInNewTab: false,
  };

  it("renders the image, text and link", () => {
    render(<CardComponent {...baseProps} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/somewhere");

    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/test.jpg");

    expect(screen.getByText("Test card")).toBeInTheDocument();
  });

  it("opens in a new tab when openInNewTab is true", () => {
    render(<CardComponent {...baseProps} openInNewTab />);

    expect(screen.getByRole("link")).toHaveAttribute("target", "_blank");
  });

  it("does not set target=_blank when openInNewTab is false", () => {
    render(<CardComponent {...baseProps} openInNewTab={false} />);

    expect(screen.getByRole("link")).not.toHaveAttribute("target", "_blank");
  });

  it("card container establishes a positioning context so the image fade stays inside the card", () => {
    // Regression test: without position: relative on the card container, the
    // absolutely-positioned ::after gradient overlay escapes to the page and
    // the dark fade covers everything below the first card.
    const source = readFileSync(join(__dirname, "card.tsx"), "utf8");
    expect(source).toMatch(/position:\s*relative/);
    expect(source).toMatch(/overflow:\s*hidden/);
  });

  it("clips the image container to the card's rounded top corners", () => {
    // Regression test: without overflow: hidden + matching border-radius on
    // the image container, the card's light background can peek through the
    // rounded corners as white slivers against a dark page.
    const source = readFileSync(join(__dirname, "card.tsx"), "utf8");
    const imageContainerBlock = source.split("const ImageContainer = styled.div`")[1];
    expect(imageContainerBlock).toMatch(/overflow:\s*hidden/);
    expect(imageContainerBlock).toMatch(/border-radius:\s*6px\s+6px\s+0\s+0/);
  });
});