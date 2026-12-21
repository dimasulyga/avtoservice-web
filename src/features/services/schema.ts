import { z } from "zod";

const positiveNumber = (message: string): z.ZodString =>
	z.string().refine((value) => value !== "" && Number(value) > 0, message);

export const serviceSchema = z.object({
	category_id: z.string().min(1, "Оберіть категорію"),
	name: z.string().trim().min(1, "Вкажіть назву").max(100, "До 100 символів"),
	price: positiveNumber("Ціна має бути більше 0"),
	norm_hours: positiveNumber("Нормогодини мають бути більше 0"),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
