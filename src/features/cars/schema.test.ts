import { describe, expect, it } from "vitest";
import { carSchema } from "./schema";

const car = {
	client_id: "1",
	vin: "WVWZZZ3CZHE123456",
	plate_number: "AA1234BB",
	brand: "Volkswagen",
	model: "Passat",
	made_year: "2017",
};

describe("carSchema", () => {
	it("приймає коректний автомобіль", () => {
		expect(carSchema.safeParse(car).success).toBe(true);
	});

	it("VIN не може містити літеру O", () => {
		expect(
			carSchema.safeParse({ ...car, vin: "WVWZZZ3CZHE12345O" }).success
		).toBe(false);
	});

	it("номер має бути латиницею у форматі AA1234BB", () => {
		expect(
			carSchema.safeParse({ ...car, plate_number: "АА1234ВВ" }).success
		).toBe(false);
		expect(
			carSchema.safeParse({ ...car, plate_number: "AA12BB" }).success
		).toBe(false);
	});

	it("рік випуску необов'язковий, але не раніше 1960", () => {
		expect(carSchema.safeParse({ ...car, made_year: "" }).success).toBe(true);
		expect(carSchema.safeParse({ ...car, made_year: "1950" }).success).toBe(
			false
		);
	});
});
