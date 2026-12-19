import { test, expect } from "@playwright/test";

// Theme override via query string (?dark / ?light) and its sessionStorage
// persistence across client-side navigation.

test.describe("Theme query string", () => {
  test("?dark applies the dark theme", async ({ page }) => {
    await page.goto("/?dark");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("?light applies the light theme even with a dark OS preference", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/?light");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });

  test("no query string follows the OS preference", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-theme",
      /.+/
    );
  });

  test("theme persists across client-side navigation via sessionStorage", async ({
    page,
  }) => {
    await page.goto("/?dark");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Client-side navigation drops the query string; the theme must survive.
    await page.getByRole("link", { name: "About Me" }).click();
    await expect(page).toHaveURL(/aboutMe/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.getByRole("link", { name: "Home" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("theme is not remembered after the tab session ends", async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("/?dark");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // A brand-new tab has an empty sessionStorage, so it must follow the OS.
    const freshPage = await context.newPage();
    await freshPage.goto("/");
    await expect(freshPage.locator("html")).not.toHaveAttribute(
      "data-theme",
      /.+/
    );

    await context.close();
  });

  test("divider uses the light style under ?light on a dark OS", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/?light");

    const divider = page.locator(".divider");
    await expect(divider).toBeVisible();
    // Light theme: white background + soft 15%-alpha fade.
    const bg = await divider.evaluate((el) =>
      getComputedStyle(el).backgroundColor
    );
    expect(bg).toBe("rgb(255, 255, 255)");
    const bgImage = await divider.evaluate((el) =>
      getComputedStyle(el).backgroundImage
    );
    expect(bgImage).toContain("rgba(0, 0, 0, 0.15)");
  });

  test("divider uses the dark style under ?dark on a light OS", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/?dark");

    const divider = page.locator(".divider");
    await expect(divider).toBeVisible();
    // Dark theme: #f8f9fa background + solid black fade.
    const bg = await divider.evaluate((el) =>
      getComputedStyle(el).backgroundColor
    );
    expect(bg).toBe("rgb(248, 249, 250)");
    const bgImage = await divider.evaluate((el) =>
      getComputedStyle(el).backgroundImage
    );
    expect(bgImage).toMatch(/rgb\(0, 0, 0\) 0%/);
    expect(bgImage).not.toContain("0.15");
  });
});

test.describe("Card image fade", () => {
  test("the fade overlay is contained within each card", async ({ page }) => {
    await page.goto("/");

    // The card container must establish a positioning context so the
    // absolutely-positioned ::after gradient stays inside the card.
    // Wait for styled-components to inject the card styles.
    await expect
      .poll(async () => {
        return page.evaluate(() => {
          const img = document.querySelector(
            "img[aria-label='Placeholder: Thumbnail']"
          );
          const container = img?.closest('[class*="CardContainer"]');
          if (!container) return "missing";
          const style = getComputedStyle(container);
          return `${style.position}/${style.overflow}`;
        });
      })
      .toBe("relative/hidden");
  });
});