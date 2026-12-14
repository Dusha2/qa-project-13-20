import { test, expect } from "@playwright/test";

test.describe("UI тести: каталог та пошук товарів (AcademyBugs)", () => {
  test.setTimeout(60000);

  test("TC-05: Успішний пошук товару Blue через бічну панель", async ({
    page,
  }) => {
    await page.goto("https://academybugs.com/store/dnk-yellow-shoes/");

    const searchInput = page.locator('input[name="ec_search"]').first();
    await searchInput.fill("Blue");
    await page.getByRole("button", { name: "Search" }).first().click();

    await expect(page.getByRole("link", { name: /Blue/i }).first()).toBeVisible(
      { timeout: 15000 },
    );
  });

  test("TC-07: Перехід на сторінку товару Flamingo Tshirt та перевірка ціни", async ({
    page,
  }) => {
    await page.goto("https://academybugs.com/find-bugs/");
    await page.getByRole("link", { name: "Flamingo Tshirt" }).first().click();

    const pageTitle = page.locator("h1").first();
    await expect(pageTitle).toHaveText("Flamingo Tshirt", { timeout: 15000 });
    await expect(
      page.locator("text=$15.14 >> visible=true").first(),
    ).toBeVisible({ timeout: 15000 });
  });
});
