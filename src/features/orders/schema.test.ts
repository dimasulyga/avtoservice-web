import { describe, expect, it } from "vitest";
import { orderItemSchema, orderSchema } from "./schema";

const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);

const valid = {
	car_id: "1",
	receptionist_id: "",
	planned_date: tomorrow,
	mileage: "120500",
	complaint: "Стукає підвіска",
};

describe("orderSchema", () => {
	it("приймає коректне замовлення", () => {
		expect(orderSchema.safeParse(valid).success).toBe(true);
	});

	it("не приймає дату в минулому", () => {
		const result = orderSchema.safeParse({
			...valid,
			planned_date: "2020-01-01",
		});
		expect(result.success).toBe(false);
		expect(result.error?.issues[0]?.message).toBe(
			"Дата не може бути в минулому"
		);
	});

	it("не приймає пробіг з літерами і коротку скаргу", () => {
		const result = orderSchema.safeParse({
			...valid,
			mileage: "12к",
			complaint: "ok",
		});
		const fields = result.error?.issues.map((issue) => issue.path[0]);
		expect(fields).toEqual(["mileage", "complaint"]);
	});
});

describe("orderItemSchema", () => {
	it("кількість має бути від 1 до 100", () => {
		const base = { service_id: "2", mechanic_id: "" };
		expect(orderItemSchema.safeParse({ ...base, quantity: "0" }).success).toBe(
			false
		);
		expect(
			orderItemSchema.safeParse({ ...base, quantity: "101" }).success
		).toBe(false);
		expect(orderItemSchema.safeParse({ ...base, quantity: "3" }).success).toBe(
			true
		);
	});
});
