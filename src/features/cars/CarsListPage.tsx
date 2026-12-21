import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCars, useDeleteCar } from "./api";

export const CarsListPage = (): FunctionComponent => {
	const { data: cars, isPending, error } = useCars();
	const deleteCar = useDeleteCar();

	const onDelete = (id: number, title: string): void => {
		if (window.confirm(`Видалити автомобіль ${title}?`)) {
			deleteCar.mutate(id);
		}
	};

	return (
		<div>
			<PageHeader
				addLink="/cars/new"
				addText="Новий автомобіль"
				title="Автомобілі"
			/>
			<ErrorMessage error={error ?? deleteCar.error} />
			{isPending ? (
				<Loader text="Завантаження автомобілів..." />
			) : (
				<table className="w-full overflow-hidden rounded bg-white shadow">
					<thead className="bg-slate-100 text-left text-sm text-slate-600">
						<tr>
							<th className="px-4 py-2">Номер</th>
							<th className="px-4 py-2">Автомобіль</th>
							<th className="px-4 py-2">VIN</th>
							<th className="px-4 py-2">Рік</th>
							<th className="px-4 py-2">Власник</th>
							<th className="px-4 py-2" />
						</tr>
					</thead>
					<tbody>
						{cars?.map((car) => (
							<tr key={car.id} className="border-t border-slate-100">
								<td className="px-4 py-2 font-mono">{car.plate_number}</td>
								<td className="px-4 py-2 font-medium">
									{car.brand} {car.model}
								</td>
								<td className="px-4 py-2 font-mono text-sm">{car.vin}</td>
								<td className="px-4 py-2">{car.made_year ?? "-"}</td>
								<td className="px-4 py-2">
									{car.client && (
										<Link
											className="text-blue-600 hover:underline"
											params={{ clientId: String(car.client.id) }}
											to="/clients/$clientId"
										>
											{car.client.full_name}
										</Link>
									)}
								</td>
								<td className="px-4 py-2 text-right">
									<Link
										className="mr-3 text-blue-600 hover:underline"
										params={{ carId: String(car.id) }}
										to="/cars/$carId"
									>
										Редагувати
									</Link>
									<button
										className="text-red-600 hover:underline"
										type="button"
										onClick={() => {
											onDelete(car.id, car.title);
										}}
									>
										Видалити
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
};
