import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
});