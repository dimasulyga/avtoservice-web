import { z } from "zod";
import { phoneRegex } from "../clients/schema";

export const positions = [
	"Майстер-приймальник",
	"Механік",
	"Старший механік",
	"Діагност",
	"Автоелектрик",
] as const;

export const employeeSchema = z.object({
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
	position: z.string().min(1, "Оберіть посаду"),
	phone: z.string().trim().regex(phoneRegex, "Телефон у форматі +380XXXXXXXXX"),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;
