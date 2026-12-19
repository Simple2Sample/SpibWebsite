import { test, expect } from "@playwright/test";

// Screenshot regression tests for the light and dark themes.
//
// The theme is forced via the ?light / ?dark query strings so the render is
// deterministic regardless of the OS color scheme. The config pins the
// viewport, color scheme, and reduced motion, and allows a small pixel-diff
// tolerance for anti-aliasing noise.

const pages = [
  { name: "home", path: "/" },
  { name: "aboutMe", path: "/aboutMe" },
];

// The infiniteSpitfire page fetches random images from an external API
// (derpibooru.org), so its content is never the same between runs. It is
// covered by a structural smoke test instead of a pixel comparison.

for (const theme of ["light", "dark"] as const) {
  test.describe(`${theme} theme screenshots`, () => {
    for (const { name, path } of pages) {
      test(`${name} page matches the ${theme} screenshot`, async ({
        page,
      }) => {
        await page.goto(`${path}?${theme}`);

        // Sanity check: the theme actually applied before capturing.
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          theme
        );

        // Let styled-components styles and images settle so the capture is
        // stable across runs.
        await page.waitForLoadState("networkidle");

        // The Spib image is an animated GIF, so its rendered frame can
        // differ between runs. Mask it so the comparison covers everything
        // else.
        await expect(page).toHaveScreenshot(
          `${name}-${theme}.png`,
          {
            fullPage: true,
            mask: [
              page.getByRole("img", {
                name: /Spitfire by wildberry-poptart/i,
              }),
            ],
          }
        );
      });
    }
  });
}

test.describe("infiniteSpitfire page", () => {
  for (const theme of ["light", "dark"] as const) {
    test(`${theme} theme renders the image viewer chrome`, async ({
      page,
    }) => {
      await page.goto(`/infiniteSpitfire?${theme}`);

      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        theme
      );

      // The page shows a loading message first, then either an image or an
      // error message once the API responds. Either way the viewer chrome
      // (navbar + instructions panel) must be present.
      await expect(
        page.getByText("Instructions:", { exact: true })
      ).toBeVisible();
      await expect(page.getByRole("link", { name: "Home" })).toBeVisible();
    });
  }
});