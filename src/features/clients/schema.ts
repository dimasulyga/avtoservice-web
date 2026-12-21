import { z } from "zod";

export const phoneRegex = /^\+380\d{9}$/;

export const clientSchema = z.object({
	last_name: z
		.string()
		.trim()
		.min(1, "Вкажіть прізвище")
		.max(50, "До 50 символів"),
	first_name: z
		.string()
		.trim()
		.min(1, "Вкажіть ім'я")
		.max(50, "До 50 символів"),
	phone: z.string().trim().regex(phoneRegex, "Телефон у форматі +380XXXXXXXXX"),
	email: z.union([z.literal(""), z.email("Некоректний email")]),
});

export type ClientFormValues = z.infer<typeof clientSchema>;
