import { z } from "zod";

const maxYear = new Date().getFullYear() + 1;

export const carSchema = z.object({
	client_id: z.string().min(1, "Оберіть власника"),
	vin: z
		.string()
		.trim()
		.regex(
			/^[A-HJ-NPR-Z0-9]{17}$/,
			"17 символів: великі латинські літери без I, O, Q і цифри"
		),
	plate_number: z
		.string()
		.trim()
		.regex(/^[A-Z]{2}\d{4}[A-Z]{2}$/, "Номер у форматі AA1234BB латиницею"),
	brand: z.string().trim().min(1, "Вкажіть марку").max(30, "До 30 символів"),
	model: z.string().trim().min(1, "Вкажіть модель").max(30, "До 30 символів"),
	made_year: z
		.string()
		.refine(
			(value) =>
				value === "" || (Number(value) >= 1960 && Number(value) <= maxYear),
			`Рік від 1960 до ${maxYear}`
		),
});

export type CarFormValues = z.infer<typeof carSchema>;
