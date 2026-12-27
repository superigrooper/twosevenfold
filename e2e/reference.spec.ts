import { expect, test } from "@playwright/test";

test(
  "главная страница открывает справочник отдельно от тренировочных модулей",
  async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Тренировочные модули" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Справочник игрока/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Правила покера/ }),
    ).toBeVisible();
  },
);

test(
  "справочник ищет термины и открывает страницу комбинации",
  async ({ page }) => {
    await page.goto("/reference");
    await expect(
      page.getByRole("heading", { name: "Справочник игрока" }),
    ).toBeVisible();
    await page.getByTestId("handbook-search").fill("эквити");
    await expect(
      page
        .getByTestId("handbook-terms")
        .getByText("Эквити", { exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Комбинации" }).click();
    await page.getByRole("link", { name: /Роял-Флэш/ }).click();
    await expect(page).toHaveURL(
      /\/reference\/combinations\/royal-flush$/,
    );
    await expect(
      page.getByRole("heading", { name: "Роял-Флэш" }),
    ).toBeVisible();
  },
);

test(
  "раздел правил открывает дисциплины и страницу H.O.R.S.E.",
  async ({ page }) => {
    await page.goto("/reference/rules");
    await expect(
      page.getByRole("heading", { name: "Правила покера" }),
    ).toBeVisible();
    await page.getByRole("link", { name: /Техасский Холдем/ }).click();
    await expect(page).toHaveURL(/\/reference\/rules\/holdem$/);
    await expect(
      page.getByRole("heading", {
        name: "Безлимитный Техасский Холдем",
      }),
    ).toBeVisible();
    await page.goto("/reference/rules/horse");
    await expect(
      page.getByRole("heading", {
        name: /H\.O\.R\.S\.E\.\s*— смешанная игра/,
      }),
    ).toBeVisible();
  },
);

test(
  "справочник не создаёт горизонтального переполнения на узком экране",
  async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto("/reference");
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(
      dimensions.viewportWidth,
    );
  },
);
