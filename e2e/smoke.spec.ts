import { expect, test } from "@playwright/test";

test("главная страница открывает три учебных модуля", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Думай в цифрах/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Pot Odds", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "SPR", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "REM", exact: true }),
  ).toBeVisible();
});

test("калькулятор Pot Odds показывает порог безубыточного колла", async ({
  page,
}) => {
  await page.goto("/training/pot-odds");
  const resultsPanel = page.locator(".result-panel");
  await expect(
    resultsPanel.getByText("Порог безубыточного колла", { exact: true }),
  ).toBeVisible();
  await expect(resultsPanel.getByText(/25\s*%/)).toBeVisible();
});

test("урок объясняет ауты и пересчитывает вероятность на тёрне", async ({
  page,
}) => {
  await page.goto("/training/pot-odds");
  await expect(
    page.getByRole("heading", { name: "Что такое ауты" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Дисконтирование аутов" }),
  ).toBeVisible();
  const exactChance = page.locator(".outs-result").first();
  await expect(exactChance).toContainText("35,0");
  await page.getByRole("button", { name: /Тёрн/ }).click();
  await expect(exactChance).toContainText("19,6");
});

test("проверка знаний показывает объяснение после ответа", async ({ page }) => {
  await page.goto("/training/pot-odds");
  await page.getByRole("button", { name: "20%", exact: true }).click();
  await page.getByRole("button", { name: "Проверить ответ" }).click();
  await expect(page.getByText("Верно")).toBeVisible();
  await expect(page.getByText(/После колла банк составит 150/)).toBeVisible();
});
