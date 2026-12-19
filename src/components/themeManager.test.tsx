import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render } from "@testing-library/react";
import ThemeManager from "@/components/themeManager";

// jsdom's default URL is http://localhost:3000/
function setSearch(search: string) {
  window.history.replaceState({}, "", `/${search}`);
}

describe("ThemeManager", () => {
  beforeEach(() => {
    sessionStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.style.colorScheme = "";
    setSearch("");
  });

  afterEach(() => {
    sessionStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.style.colorScheme = "";
    setSearch("");
  });

  it("applies the dark theme from ?dark", () => {
    setSearch("?dark");
    render(<ThemeManager />);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });

  it("applies the light theme from ?light", () => {
    setSearch("?light");
    render(<ThemeManager />);

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.style.colorScheme).toBe("light");
  });

  it("applies the theme from ?theme=dark and ?theme=light", () => {
    setSearch("?theme=dark");
    render(<ThemeManager />);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    setSearch("?theme=light");
    render(<ThemeManager />);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("prefers ?theme over the shorthand params", () => {
    setSearch("?theme=light&dark");
    render(<ThemeManager />);

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("ignores invalid theme values", () => {
    setSearch("?theme=sepia");
    render(<ThemeManager />);

    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
  });

  it("stores the theme in sessionStorage", () => {
    setSearch("?dark");
    render(<ThemeManager />);
    expect(sessionStorage.getItem("theme")).toBe("dark");

    setSearch("?light");
    render(<ThemeManager />);
    expect(sessionStorage.getItem("theme")).toBe("light");
  });

  it("falls back to the stored session theme when the URL has none", () => {
    sessionStorage.setItem("theme", "dark");
    render(<ThemeManager />);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("lets the URL override a conflicting stored theme", () => {
    sessionStorage.setItem("theme", "dark");
    setSearch("?light");
    render(<ThemeManager />);

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(sessionStorage.getItem("theme")).toBe("light");
  });

  it("ignores invalid values stored in sessionStorage", () => {
    sessionStorage.setItem("theme", "nonsense");
    render(<ThemeManager />);

    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
  });

  it("removes the theme when there is no query string and no stored theme", () => {
    document.documentElement.setAttribute("data-theme", "dark");
    render(<ThemeManager />);

    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    expect(document.documentElement.style.colorScheme).toBe("");
  });

  it("does not overwrite sessionStorage when the URL has no theme", () => {
    sessionStorage.setItem("theme", "dark");
    render(<ThemeManager />);

    expect(sessionStorage.getItem("theme")).toBe("dark");
  });

  it("renders nothing", () => {
    const { container } = render(<ThemeManager />);
    expect(container.innerHTML).toBe("");
  });
});