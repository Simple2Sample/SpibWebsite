import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads with the correct title", async ({ page }) => {
    await expect(page).toHaveTitle(/Spib/i);
  });

  test("renders the navbar with all links", async ({ page }) => {
    const navbar = page.locator("nav.navbar");
    await expect(navbar).toBeVisible();
    await expect(navbar.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(navbar.getByRole("link", { name: "Infinite Spitfire" })).toBeVisible();
    await expect(navbar.getByRole("link", { name: "About Me" })).toBeVisible();
    await expect(navbar.getByRole("link", { name: "Donate" })).toHaveAttribute(
      "href",
      "https://ko-fi.com/simplesample"
    );
  });

  test("renders the Spib animation", async ({ page }) => {
    await expect(
      page.getByRole("img", { name: /Spitfire by wildberry-poptart/i })
    ).toBeVisible();
  });

  test("matches the home page screenshot", async ({ page }) => {
    // The Spib image is an animated GIF, so its rendered frame can differ
    // between runs. Mask it so the comparison covers everything else.
    await expect(page).toHaveScreenshot("home.png", {
      fullPage: true,
      mask: [page.getByRole("img", { name: /Spitfire by wildberry-poptart/i })],
    });
  });

  test("renders the three content cards", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Looking for the old page?" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Who am I?" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Buy me a coffee!" })).toBeVisible();
  });

  test("card links point to the right destinations", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Looking for the old page?" })).toHaveAttribute(
      "href",
      "infiniteSpitfire"
    );
    await expect(page.getByRole("link", { name: "Who am I?" })).toHaveAttribute(
      "href",
      "aboutMe"
    );
    await expect(page.getByRole("link", { name: "Buy me a coffee!" })).toHaveAttribute(
      "href",
      "https://ko-fi.com/simplesample"
    );
  });

  test("navigates to the About Me page via card", async ({ page }) => {
    await page.getByRole("link", { name: "Who am I?" }).click();
    await expect(page).toHaveURL(/aboutMe/);
    await expect(page.getByRole("heading", { name: "Hey there!" })).toBeVisible();
  });

  test("navigates to Infinite Spitfire via card", async ({ page }) => {
    // Stub the derpibooru API so the test never hits the real service.
    await page.route(/derpibooru\.org\/api/, (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ images: [] }),
      })
    );
    await page.getByRole("link", { name: "Looking for the old page?" }).click();
    await expect(page).toHaveURL(/infiniteSpitfire/);
    await expect(
      page.getByRole("heading", { name: /Loading yellow fire horse/i })
    ).toBeVisible();
  });
});