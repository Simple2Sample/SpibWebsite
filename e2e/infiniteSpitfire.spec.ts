import { test, expect } from "@playwright/test";

// The Infinite Spitfire page fetches random images from the derpibooru.org
// API. To avoid hammering their API (and because the results are random),
// every test stubs the API with a fixed fixture instead of hitting the network.
const FIXTURE_IMAGES = [
  {
    id: 1,
    representations: { large: "https://example.com/spitfire-1.jpg" },
    tags: ["artist:SomeArtist", "spitfire"],
  },
  {
    id: 2,
    representations: { large: "https://example.com/spitfire-2.jpg" },
    tags: ["spitfire"],
  },
  {
    id: 3,
    representations: { large: "https://example.com/spitfire-3.jpg" },
    tags: ["artist:OtherArtist", "spitfire"],
  },
];

const API_PATTERN = /derpibooru\.org\/api/;

test.describe("Infinite Spitfire page", () => {
  test.beforeEach(async ({ page }) => {
    await page.route(API_PATTERN, (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ images: FIXTURE_IMAGES }),
      })
    );
    // Serve a small deterministic placeholder image for the fixture URLs
    // (an empty body would render as a broken image, which looks different
    // across platforms and makes screenshot comparisons unreliable).
    const PLACEHOLDER_PNG = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
      "base64"
    );
    await page.route("https://example.com/**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "image/png",
        body: PLACEHOLDER_PNG,
      })
    );
    await page.goto("/infiniteSpitfire");
    // The keydown handler lives on the content container, so it must be
    // focused for keyboard navigation to work.
    await page.locator('[tabindex="0"]').focus();
  });

  test("renders the navbar", async ({ page }) => {
    const navbar = page.locator("nav.navbar");
    await expect(navbar).toBeVisible();
    await expect(navbar.getByRole("link", { name: "Infinite Spitfire" })).toBeVisible();
  });

  test("shows a loading state before images arrive", async ({ page }) => {
    // Delay the stubbed API so the loading state is observable.
    await page.unroute(API_PATTERN);
    await page.route(API_PATTERN, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ images: FIXTURE_IMAGES }),
      });
    });
    await page.reload();

    await expect(
      page.getByRole("heading", { name: /Loading yellow fire horse/i })
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /beautiful pegaus called Spitfire/i })
    ).toBeVisible();
  });

  test("renders the instructions", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Instructions:" })).toBeVisible();
    await expect(
      page.getByText(/Press "A" or "D", arrows or swipe to navigate/i)
    ).toBeVisible();
    await expect(page.getByText("Click to open image in new tab")).toBeVisible();
    await expect(page.getByText("Images hosted by Derpibooru")).toBeVisible();
  });

  test("shows the artist credit for the current image", async ({ page }) => {
    await expect(page.getByText("Made by SomeArtist")).toBeVisible();
  });

  test("shows 'Unknown' artist credit when the image has no artist tag", async ({
    page,
  }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();

    // Move to the second fixture image, which has no artist tag.
    await page.keyboard.press("d");
    await expect(image).toHaveAttribute("src", /spitfire-2\.jpg/);
    await expect(page.getByText("Made by Unknown")).toBeVisible();
  });

  test("loads an image from the (stubbed) API", async ({ page }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute("src", /spitfire-1\.jpg/);
  });

  test("navigates to the next image with the D key", async ({ page }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();

    await page.keyboard.press("d");
    await expect(image).toHaveAttribute("src", /spitfire-2\.jpg/);
  });

  test("navigates to the next image with the right arrow key", async ({ page }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(image).toHaveAttribute("src", /spitfire-2\.jpg/);
  });

  test("does not go before the first image with the A key", async ({ page }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();

    await page.keyboard.press("a");
    await expect(image).toHaveAttribute("src", /spitfire-1\.jpg/);
  });

  test("navigates back with the A key after moving forward", async ({ page }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();

    await page.keyboard.press("d");
    await expect(image).toHaveAttribute("src", /spitfire-2\.jpg/);

    await page.keyboard.press("a");
    await expect(image).toHaveAttribute("src", /spitfire-1\.jpg/);
  });

  test("matches the Infinite Spitfire page screenshot", async ({ page }) => {
    // Wait for the stubbed image to render before comparing.
    await expect(
      page.getByRole("img", { name: /beautiful pegaus called Spitfire/i })
    ).toBeVisible();
    await expect(page).toHaveScreenshot("infinite-spitfire.png", {
      fullPage: true,
    });
  });

  test("opens the image in a new tab on click", async ({ page, context }) => {
    const image = page.getByRole("img", { name: /beautiful pegaus called Spitfire/i });
    await expect(image).toBeVisible();

    const popupPromise = context.waitForEvent("page");
    await image.click();
    const popup = await popupPromise;
    await expect(popup).toHaveURL("https://derpibooru.org/images/1");
  });
});