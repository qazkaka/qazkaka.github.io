import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("release demos and screenshot enlargement work from the #new link", async ({
  page,
}) => {
  await page.goto("/monoklog/#new");
  const release = page.getByRole("region", { name: /すぐ残せる/ });
  const web = release.getByRole("tab", { name: /^Webから登録/ });
  const drafts = release.getByRole("tab", { name: /^途中から再開/ });

  await expect(web).toHaveAttribute("aria-selected", "true");
  await expect(release.getByRole("status")).toContainText("予算・目安価格");
  await release
    .getByRole("button", { name: "持っている物", exact: true })
    .click();
  await expect(release.getByRole("status")).toContainText("購入価格");

  await web.press("ArrowRight");
  await expect(drafts).toBeFocused();
  await expect(drafts).toHaveAttribute("aria-selected", "true");
  await expect(release.getByRole("status")).toContainText("＋から再開");
  const discard = release.getByRole("button", {
    name: "破棄する",
    exact: true,
  });
  await discard.click();
  await expect(discard).toHaveAttribute("aria-pressed", "true");
  await expect(release.getByRole("status")).toContainText("消して");

  const enlarge = release.getByRole("button", {
    name: "途中から再開の画面を拡大",
  });
  await enlarge.click();
  const dialog = page.getByRole("dialog", { name: "途中から再開" });
  await expect(dialog.getByRole("img")).toBeVisible();
  await expect
    .poll(() =>
      dialog
        .getByRole("img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(enlarge).toBeFocused();
  await expect(
    release.getByRole("link", { name: "1.8の使い方を見る" }),
  ).toHaveAttribute("href", "/monoklog/support.html#faq-new");
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`release showcase passes automated accessibility checks in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/monoklog/#new");
    for (const name of [/^Webから登録/, /^途中から再開/]) {
      await page.locator("#new").getByRole("tab", { name }).click();
      const { violations } = await new AxeBuilder({ page })
        .include("#new")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        violations.map(({ id, nodes }) => ({
          id,
          nodes: nodes.map(({ target }) => target),
        })),
      ).toEqual([]);
    }
  });
}
