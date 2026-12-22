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
  const knowledgeCheck = page.locator("#knowledge-check");
  await knowledgeCheck
    .getByRole("button", { name: "20%", exact: true })
    .click();
  await knowledgeCheck.getByRole("button", { name: "Проверить ответ" }).click();
  await expect(knowledgeCheck.getByText("Верно")).toBeVisible();
  await expect(
    knowledgeCheck.getByText(/После колла банк составит 150/),
  ).toBeVisible();
});

test("практика открывает следующий уровень после успешного прохождения", async ({
  page,
}) => {
  await page.goto("/training/pot-odds#practice");
  const practice = page.locator(".practice-exercise");

  await expect(
    practice.getByRole("heading", { name: "Цена колла" }),
  ).toBeVisible();
  await expect(
    practice.getByRole("button", { name: "Ауты и вероятность" }),
  ).toBeDisabled();

  const answers = ["20%", "25%", "50%"];
  for (const [index, answer] of answers.entries()) {
    await practice.getByRole("button", { name: answer, exact: true }).click();
    await practice.getByRole("button", { name: "Проверить ответ" }).click();
    await expect(practice.getByText("Верно", { exact: true })).toBeVisible();

    const nextButtonName =
      index === answers.length - 1 ? "Завершить уровень" : "Следующая раздача";
    await practice.getByRole("button", { name: nextButtonName }).click();
  }

  await expect(
    practice.getByRole("heading", { name: "Уровень пройден" }),
  ).toBeVisible();
  await practice
    .getByRole("button", { name: "Перейти к следующему уровню" })
    .click();
  await expect(
    practice.getByRole("heading", { name: "Ауты и вероятность" }),
  ).toBeVisible();
});

test("практические раздачи не создают горизонтального переполнения на телефоне", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/training/pot-odds#practice");

  await expect(
    page.getByRole("heading", { name: "Практические раздачи" }),
  ).toBeVisible();

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(
    dimensions.viewportWidth,
  );
});

test("страница Equity vs Range считает диапазон и сравнивает его с Pot Odds", async ({
  page,
}) => {
  await page.goto("/training/equity-vs-range");
  await expect(
    page.getByRole("heading", { name: "Equity vs Range" }),
  ).toBeVisible();

  const calculator = page.locator(".equity-calculator");
  await calculator.getByRole("button", { name: "Рассчитать equity" }).click();
  await expect(
    calculator.getByText("Твоё equity", { exact: true }),
  ).toBeVisible();
  await expect(
    calculator.getByText("Порог Pot Odds", { exact: true }),
  ).toBeVisible();
  await expect(calculator.getByText("Осталось после блокеров:")).toBeVisible();
});

test("калькулятор Equity vs Range позволяет выбирать карты из колоды", async ({
  page,
}) => {
  await page.goto("/training/equity-vs-range");
  const calculator = page.locator(".equity-calculator");

  await expect(
    calculator.getByRole("button", { name: "Выбрать слот Hero 1: As" }),
  ).toBeVisible();
  await expect(
    calculator.getByRole("button", { name: "Выбрать слот Борд 3: 2c" }),
  ).toBeVisible();

  await calculator.getByRole("button", { name: "Черви" }).click();
  await expect(
    calculator.getByRole("button", { name: "Выбрать карту Kh" }),
  ).toBeDisabled();

  await calculator.getByRole("button", { name: "Пики" }).click();
  await calculator.getByRole("button", { name: "Выбрать карту Qs" }).click();
  await expect(
    calculator.getByRole("button", { name: "Выбрать слот Hero 1: Qs" }),
  ).toBeVisible();

  await calculator.getByRole("button", { name: "Выбрать карту As" }).click();
  await expect(
    calculator.getByRole("button", { name: "Выбрать слот Hero 2: As" }),
  ).toBeVisible();

  await calculator.getByRole("button", { name: "+ Добавить тёрн" }).click();
  await expect(
    calculator.getByRole("button", { name: "Выбрать слот Борд 4: пустой" }),
  ).toBeVisible();
  await calculator.getByRole("button", { name: "Выбрать карту Ts" }).click();
  await expect(
    calculator.getByRole("button", { name: "Выбрать слот Борд 4: Ts" }),
  ).toBeVisible();
});

test("калькулятор Equity vs Range остаётся в пределах мобильного экрана", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/training/equity-vs-range");
  await page.getByRole("button", { name: "Рассчитать equity" }).click();

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(
    dimensions.viewportWidth,
  );
});


test("калькулятор учитывает частоты комбинаций в диапазоне", async ({
  page,
}) => {
  await page.goto("/training/equity-vs-range");
  const calculator = page.locator(".equity-calculator");

  await calculator.getByLabel("Диапазон соперника").fill("KK, QQ@25%");
  await calculator.getByRole("button", { name: "Рассчитать equity" }).click();

  await expect(calculator.getByText("Вес после блокеров:")).toBeVisible();
  await expect(calculator.getByText("Частичных комбинаций:")).toBeVisible();
  await expect(
    calculator.getByText(/Частота задаёт, как часто конкретная рука/),
  ).toBeVisible();
});
