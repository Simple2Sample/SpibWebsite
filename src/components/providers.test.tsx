import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  useServerInsertedHTML: (cb: () => React.ReactNode) => {
    // Simulate the server calling the callback and render its output
    const output = cb();
    return output;
  },
}));

import StyledComponentsRegistry from "@/components/providers";

describe("StyledComponentsRegistry", () => {
  it("renders its children", () => {
    render(
      <StyledComponentsRegistry>
        <span>child content</span>
      </StyledComponentsRegistry>
    );

    expect(screen.getByText("child content")).toBeInTheDocument();
  });
});