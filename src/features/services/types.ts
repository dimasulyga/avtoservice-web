export type Service = {
	id: number;
	name: string;
	price: number;
	norm_hours: number;
	category: { id: number; name: string } | null;
};

export type Category = {
	id: number;
	name: string;
	services_count: number;
};
