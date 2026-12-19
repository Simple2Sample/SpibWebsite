import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Divider from "@/components/mainPage/divider";

describe("Divider", () => {
  it("renders a divider container with the expected classes", () => {
    const { container } = render(<Divider />);

    const divider = container.firstChild as HTMLElement;
    expect(divider).toHaveClass("divider");
    expect(divider).toHaveClass("bg-light");
  });
});