import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { MainPageGrid } from "@/components/styles/mainBar.Styles";

describe("MainPageGrid", () => {
  it("renders its children inside a grid container", () => {
    render(
      <MainPageGrid>
        <span>grid content</span>
      </MainPageGrid>
    );

    expect(screen.getByText("grid content")).toBeInTheDocument();
  });

  it("uses an auto hero row so both hero buttons stay visible on narrow screens", () => {
    // Regression test: a fixed 390px hero row clipped the second button
    // behind the divider on narrow viewports.
    const source = readFileSync(
      join(__dirname, "mainBar.Styles.tsx"),
      "utf8"
    );
    expect(source).toContain("grid-template-rows: 64px auto 32px 1fr 48px");
    expect(source).not.toContain("390px");
  });
});