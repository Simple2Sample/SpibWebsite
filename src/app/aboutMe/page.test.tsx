import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutMePage from "@/app/aboutMe/page";

describe("AboutMePage", () => {
  it("renders the intro heading and name", () => {
    render(<AboutMePage />);

    expect(screen.getByRole("heading", { name: "Hey there!" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "My name is Simple Sæmple (aka Simon / Simple)",
      })
    ).toBeInTheDocument();
  });

  it("renders the bio text", () => {
    render(<AboutMePage />);

    expect(
      screen.getByText(/horse artist from Norway/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/plant enthusiast/i)).toBeInTheDocument();
  });

  it("renders the contact information", () => {
    render(<AboutMePage />);

    expect(screen.getByText("Contact me:")).toBeInTheDocument();
    expect(screen.getByText("SimpleSaemple")).toBeInTheDocument();
    expect(screen.getByText("@SimpleSaemple")).toBeInTheDocument();
  });

  it("renders the OC image with credit", () => {
    render(<AboutMePage />);

    expect(screen.getByAltText("")).toBeInTheDocument();
    expect(
      screen.getByText("My OC, Simple Sæmple. Art by lRusu")
    ).toBeInTheDocument();
  });

  it("renders the navbar", () => {
    render(<AboutMePage />);

    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
  });
});