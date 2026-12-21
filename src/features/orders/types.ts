export const ORDER_STATUSES = [
	"Записано",
	"Прийнято",
	"В роботі",
	"Готово",
	"Видано",
	"Скасовано",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

type Person = { id: number; full_name: string };

export type OrderItem = {
	id: number;
	service: { id: number; name: string };
	mechanic: (Person & { position: string }) | null;
	quantity: number;
	price: number;
	sum: number;
};

export type Order = {
	id: number;
	status: OrderStatus;
	created_at: string;
	planned_date: string;
	completed_at: string | null;
	mileage: number | null;
	complaint: string;
	car: { id: number; plate_number: string; brand: string; model: string };
	client: (Person & { phone: string }) | null;
	receptionist: (Person & { position: string }) | null;
	services: Array<OrderItem>;
	total: number;
};
