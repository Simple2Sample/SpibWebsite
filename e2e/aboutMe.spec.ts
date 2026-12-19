import { test, expect } from "@playwright/test";

test.describe("About Me page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/aboutMe");
  });

  test("renders the intro headings", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Hey there!" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /My name is Simple Sæmple/i })
    ).toBeVisible();
  });

  test("renders the bio text", async ({ page }) => {
    await expect(page.getByText(/horse artist from Norway/i)).toBeVisible();
    await expect(page.getByText(/plant enthusiast/i)).toBeVisible();
  });

  test("renders the contact information", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Contact me:" })).toBeVisible();
    await expect(page.getByText("SimpleSaemple", { exact: true })).toBeVisible();
    await expect(page.getByText("@SimpleSaemple", { exact: true })).toBeVisible();
  });

  test("renders the OC image with credit", async ({ page }) => {
    // The image has no alt text, so locate it by its source file.
    await expect(page.locator('img[src="/SimpleSaemple.png"]')).toBeVisible();
    await expect(page.getByText(/My OC, Simple Sæmple. Art by lRusu/i)).toBeVisible();
  });

  test("renders the navbar", async ({ page }) => {
    const navbar = page.locator("nav.navbar");
    await expect(navbar).toBeVisible();
    await expect(navbar.getByRole("link", { name: "Home" })).toBeVisible();
  });

  test("matches the About Me page screenshot", async ({ page }) => {
    await expect(page).toHaveScreenshot("about-me.png", { fullPage: true });
  });

  test("navigates back home via navbar", async ({ page }) => {
    await page.locator("nav.navbar").getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("link", { name: "Who am I?" })).toBeVisible();
  });
});