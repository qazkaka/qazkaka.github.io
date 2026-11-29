import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { copy, sitePath } from "../lib/content";
import {
  extensionCopy,
  extensionRepository,
  extensionZip,
} from "../lib/extension";

for (const locale of ["en", "ja"] as const) {
  test(`${locale}: the extension, support and privacy pages are connected at their public URLs`, async ({
    page,
  }) => {
    const t = copy[locale];
    const extension = extensionCopy[locale];
    const home = sitePath(locale);
    const other = sitePath(locale === "ja" ? "en" : "ja");
    await page.goto(home);
    await expect(
      page.getByRole("link", { name: extension.learnMore }),
    ).toHaveAttribute("href", "#extension");
    const card = page.getByRole("region", { name: extension.title });
    await expect(
      card.getByRole("link", { name: extension.repository }),
    ).toHaveAttribute("href", extensionRepository);
    await card.getByRole("link", { name: extension.guide }).click();
    await expect(page).toHaveURL(`${home}support.html#extension`);
    await expect(page.locator("#extension")).toHaveText(extension.supportTitle);
    const guide = page.getByRole("region", { name: extension.supportTitle });
    await expect(
      guide.getByRole("link", { name: extension.zipLink }),
    ).toHaveAttribute("href", extensionZip);
    await expect(
      page.getByRole("link", { name: extension.supportTitle }),
    ).toHaveAttribute("href", "#extension");
    await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
    await page
      .getByRole("navigation", { name: t.language })
      .getByRole("link")
      .click();
    await expect(page).toHaveURL(`${other}support.html`);
    await page.goto(`${home}support.html`);
    await page
      .getByRole("complementary")
      .getByRole("link", { name: t.privacy })
      .click();
    await expect(page).toHaveURL(`${home}PrivacyPolicy.html`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(t.privacy);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://qazkaka.github.io${home}PrivacyPolicy.html`,
    );
    await expect(page.locator("#collection")).toBeVisible();
    await expect(page.locator("#changes")).toBeVisible();
    await page
      .getByRole("navigation", { name: t.language })
      .getByRole("link")
      .click();
    await expect(page).toHaveURL(`${other}PrivacyPolicy.html`);
  });

  test(`${locale}: support and privacy fit a small viewport and pass light and dark accessibility checks`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 850 });
    for (const file of ["support.html", "PrivacyPolicy.html"]) {
      for (const colorScheme of ["light", "dark"] as const) {
        await page.emulateMedia({ colorScheme });
        await page.goto(sitePath(locale) + file);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(321);
        const result = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        expect(result.violations).toEqual([]);
      }
    }
  });
}
