export type CarShort = {
	id: number;
	plate_number: string;
	brand: string;
	model: string;
};

export type Client = {
	id: number;
	last_name: string;
	first_name: string;
	full_name: string;
	phone: string;
	email: string | null;
	reg_date: string;
	cars: Array<CarShort>;
};
