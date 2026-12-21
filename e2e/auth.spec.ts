import { expect, test } from "@playwright/test";

// перед запуском потрібні avtoservice-api (порт 4000) і pnpm dev (порт 5173)

test("неавторизованого користувача перекидає на сторінку входу", async ({
	page,
}) => {
	await page.goto("/orders");
	await expect(page).toHaveURL(/\/login\?redirect=/);
	await expect(
		page.getByRole("heading", { name: "Вхід до системи" })
	).toBeVisible();
});

test("порожня форма входу показує помилки Zod", async ({ page }) => {
	await page.goto("/login");
	await page.getByRole("button", { name: "Увійти" }).click();
	await expect(page.getByText("Невірний формат email")).toBeVisible();
	await expect(page.getByText("Пароль від 4 символів")).toBeVisible();
});

test("після входу відкривається список замовлень", async ({ page }) => {
	await page.goto("/login");
	await page.getByLabel("Email").fill("admin@admin.com");
	await page.getByLabel("Пароль").fill("pass1");
	await page.getByRole("button", { name: "Увійти" }).click();
	await expect(page).toHaveURL(/\/orders$/);
	await expect(page.getByRole("heading", { name: "Замовлення" })).toBeVisible();
	await expect(page.getByText("Разом")).toBeVisible();
	await page.getByRole("button", { name: "Вийти" }).click();
	await expect(page).toHaveURL(/\/login/);
});
