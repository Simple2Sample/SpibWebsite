import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Navbar from "@/components/mainPage/navbar";

describe("Navbar", () => {
  it("renders the logo and brand", () => {
    render(<Navbar />);

    const logo = screen.getByAltText("");
    expect(logo).toHaveAttribute("src", "/logo192small.png");
    expect(screen.getByText("Spib.no")).toBeInTheDocument();
  });

  it("renders navigation links to all pages", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: /Home/ })).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("link", { name: "Infinite Spitfire" })
    ).toHaveAttribute("href", "infiniteSpitfire");
    expect(screen.getByRole("link", { name: "About Me" })).toHaveAttribute(
      "href",
      "aboutMe"
    );
  });

  it("renders the donate link opening in a new tab", () => {
    render(<Navbar />);

    const donate = screen.getByRole("link", { name: "Donate" });
    expect(donate).toHaveAttribute("href", "https://ko-fi.com/simplesample");
    expect(donate).toHaveAttribute("target", "_blank");
  });
});