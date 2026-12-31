import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("release demos and screenshot enlargement work from the #new link", async ({
  page,
}) => {
  await page.goto("/monoklog/#new");
  const release = page.getByRole("region", { name: /すぐ残せる/ });
  const web = release.getByRole("tab", { name: /^Webから登録/ });
  const bulk = release.getByRole("tab", { name: /^まとめて登録/ });

  await expect(web).toHaveAttribute("aria-selected", "true");
  await expect(release.getByRole("status")).toContainText("予算・目安価格");
  await release
    .getByRole("button", { name: "持っている物", exact: true })
    .click();
  await expect(release.getByRole("status")).toContainText("購入価格");

  await web.press("ArrowRight");
  await expect(bulk).toBeFocused();
  await expect(bulk).toHaveAttribute("aria-selected", "true");
  const camera = release.getByRole("button", { name: "カメラ", exact: true });
  await camera.click();
  await release
    .getByRole("button", { name: "ヘッドホン", exact: true })
    .click();
  await expect(release.getByRole("status")).toContainText("2件");
  await camera.click();
  await expect(camera).toHaveAttribute("aria-pressed", "false");
  await expect(release.getByRole("status")).toContainText("1件");

  const enlarge = release.getByRole("button", {
    name: "まとめて登録の画面を拡大",
  });
  await enlarge.click();
  const dialog = page.getByRole("dialog", { name: "まとめて登録" });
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
    for (const name of [/^Webから登録/, /^まとめて登録/]) {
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
