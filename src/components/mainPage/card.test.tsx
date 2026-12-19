import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
});