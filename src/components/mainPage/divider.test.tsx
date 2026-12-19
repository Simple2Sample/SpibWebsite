import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Divider from "@/components/mainPage/divider";

describe("Divider", () => {
  it("renders a divider container with the expected classes", () => {
    const { container } = render(<Divider />);

    const divider = container.firstChild as HTMLElement;
    expect(divider).toHaveClass("divider");
    expect(divider).toHaveClass("bg-light");
  });

  it("is theme agnostic: colors come from CSS variables, not media queries", () => {
    const { container } = render(<Divider />);
    expect((container.firstChild as HTMLElement).className).toBeTruthy();

    // The styled-component definition itself must not contain theme-dependent
    // rules; theming lives in globals.css via --divider-bg / --divider-fade.
    const source = readFileSync(join(__dirname, "divider.tsx"), "utf8");
    expect(source).toContain("var(--divider-bg)");
    expect(source).toContain("var(--divider-fade)");
    expect(source).not.toContain("prefers-color-scheme");
    expect(source).not.toContain("!important");
  });
});