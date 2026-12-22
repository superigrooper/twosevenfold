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

test("калькулятор Pot Odds показывает пороговую эквити", async ({ page }) => {
  await page.goto("/training/pot-odds");
  await expect(page.getByText("Минимальная эквити для колла")).toBeVisible();
  await expect(page.getByText(/25\s*%/)).toBeVisible();
});
