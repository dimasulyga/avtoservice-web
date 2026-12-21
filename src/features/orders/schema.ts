import { z } from "zod";
import { ORDER_STATUSES } from "./types";

const today = (): string => new Date().toISOString().slice(0, 10);

const mileage = z
	.string()
	.refine(
		(value) =>
			value === "" || (/^\d+$/.test(value) && Number(value) <= 2_000_000),
		"Пробіг від 0 до 2 000 000 км"
	);

const complaint = z
	.string()
	.trim()
	.min(3, "Опишіть проблему (від 3 символів)")
	.max(1000, "До 1000 символів");

export const orderSchema = z.object({
	car_id: z.string().min(1, "Оберіть автомобіль"),
	receptionist_id: z.string(),
	planned_date: z
		.string()
		.min(1, "Вкажіть дату")
		.refine((value) => value >= today(), "Дата не може бути в минулому"),
	mileage,
	complaint,
});

export const orderEditSchema = z.object({
	status: z.enum(ORDER_STATUSES),
	receptionist_id: z.string(),
	planned_date: z.string().min(1, "Вкажіть дату"),
	mileage,
	complaint,
});

export const orderItemSchema = z.object({
	service_id: z.string().min(1, "Оберіть послугу"),
	mechanic_id: z.string(),
	quantity: z
		.string()
		.regex(/^\d+$/, "Введіть ціле число")
		.refine(
			(value) => Number(value) >= 1 && Number(value) <= 100,
			"Кількість від 1 до 100"
		),
});

export type OrderFormValues = z.infer<typeof orderSchema>;
export type OrderEditValues = z.infer<typeof orderEditSchema>;
export type OrderItemValues = z.infer<typeof orderItemSchema>;
