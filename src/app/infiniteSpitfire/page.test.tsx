import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import type DerpibooruImage from "@/Types/derpibooruImage";
import InfiniteSpitfirePage from "@/app/infiniteSpitfire/page";

const makeImage = (id: number, tags: string[] = ["artist:someone"]): DerpibooruImage =>
  ({
    id,
    tags,
    representations: {
      full: `https://example.com/${id}/full`,
      large: `https://example.com/${id}/large`,
      medium: `https://example.com/${id}/medium`,
      small: `https://example.com/${id}/small`,
      thumb_tiny: `https://example.com/${id}/tiny`,
    },
  }) as unknown as DerpibooruImage;

const originalLocation = window.location;

const setLocationSearch = (search: string) => {
  Object.defineProperty(window, "location", {
    writable: true,
    configurable: true,
    value: { ...originalLocation, search },
  });
};

describe("InfiniteSpitfirePage", () => {
  beforeEach(() => {
    setLocationSearch("");
    global.fetch = vi.fn();
  });

  afterEach(() => {
    Object.defineProperty(window, "location", {
      writable: true,
      configurable: true,
      value: originalLocation,
    });
    vi.restoreAllMocks();
  });

  it("shows the loading text before images arrive", () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockReturnValue(new Promise(() => {}));

    render(<InfiniteSpitfirePage />);

    expect(screen.getByText("Loading yellow fire horse...")).toBeInTheDocument();
  });

  it("fetches the default Spitfire query when there is no search string", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(1)] }),
    });

    render(<InfiniteSpitfirePage />);

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    const url = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    expect(url).toContain("derpibooru.org/api/v1/json/search/images");
    expect(url).toContain("spitfire");
    expect(url).toContain("sf=random");
  });

  it("renders the image and artist name after loading", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(42, ["artist:wildberry-poptart", "spitfire"])] }),
    });

    render(<InfiniteSpitfirePage />);

    const img = await screen.findByAltText(
      "Image of a beautiful pegaus called Spitfire"
    );
    expect(img).toHaveAttribute("src", "https://example.com/42/large");
    expect(screen.getByText("Made by wildberry-poptart")).toBeInTheDocument();
  });

  it("shows 'Unknown' artist when there is no artist tag", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(7, ["spitfire"])] }),
    });

    render(<InfiniteSpitfirePage />);

    await screen.findByAltText("Image of a beautiful pegaus called Spitfire");
    expect(screen.getByText("Made by Unknown")).toBeInTheDocument();
  });

  it("shows the error message when fetching fails", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValue(new Error("network"));

    render(<InfiniteSpitfirePage />);

    expect(
      await screen.findByText("Error fetching images. Please try again later.")
    ).toBeInTheDocument();
    consoleSpy.mockRestore();
  });

  it("uses the nsfw endpoint when the search string is ?nsfw", async () => {
    setLocationSearch("?nsfw");
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(3)] }),
    });

    render(<InfiniteSpitfirePage />);

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    const url = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    expect(url).toContain("filter_id=195915");
    expect(url).toContain("explicit");
  });

  it("appends a custom query string to the base URL", async () => {
    setLocationSearch("?q=rainbowdash");
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(5)] }),
    });

    render(<InfiniteSpitfirePage />);

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    const url = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    expect(url).toContain("q=rainbowdash");
    expect(url).toContain("score.gte%3A100");
  });

  it("advances to the next image on ArrowRight and back on ArrowLeft", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(1), makeImage(2), makeImage(3)] }),
    });

    render(<InfiniteSpitfirePage />);

    const img = await screen.findByAltText(
      "Image of a beautiful pegaus called Spitfire"
    );
    expect(img).toHaveAttribute("src", "https://example.com/1/large");

    fireEvent.keyDown(img.parentElement!, { key: "ArrowRight" });
    await waitFor(() =>
      expect(img).toHaveAttribute("src", "https://example.com/2/large")
    );

    fireEvent.keyDown(img.parentElement!, { key: "a" });
    await waitFor(() =>
      expect(img).toHaveAttribute("src", "https://example.com/1/large")
    );
  });

  it("ignores repeated keydown events", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(1), makeImage(2)] }),
    });

    render(<InfiniteSpitfirePage />);

    const img = await screen.findByAltText(
      "Image of a beautiful pegaus called Spitfire"
    );

    fireEvent.keyDown(img.parentElement!, { key: "d", repeat: true });
    expect(img).toHaveAttribute("src", "https://example.com/1/large");
  });

  it("opens the current image in a new tab on tap", async () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(99)] }),
    });

    render(<InfiniteSpitfirePage />);

    const img = await screen.findByAltText(
      "Image of a beautiful pegaus called Spitfire"
    );
    // react-swipeable triggers onTap on mouse up (trackMouse: true)
    fireEvent.mouseDown(img);
    fireEvent.mouseUp(img);

    expect(openSpy).toHaveBeenCalledWith(
      "https://derpibooru.org/images/99",
      "_blank",
      "noopener,noreferrer"
    );
    openSpy.mockRestore();
  });

  it("renders the instructions", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      json: async () => ({ images: [makeImage(1)] }),
    });

    render(<InfiniteSpitfirePage />);

    expect(screen.getByText("Instructions:")).toBeInTheDocument();
    expect(
      screen.getByText(/Press "A" or "D", arrows or swipe to navigate/)
    ).toBeInTheDocument();
    expect(screen.getByText("Images hosted by Derpibooru")).toBeInTheDocument();
  });
});