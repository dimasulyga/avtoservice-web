export type Car = {
	id: number;
	vin: string;
	plate_number: string;
	brand: string;
	model: string;
	made_year: number | null;
	title: string;
	client: { id: number; full_name: string; phone: string } | null;
	orders?: Array<{
		id: number;
		status: string;
		planned_date: string;
		complaint: string;
	}>;
};
