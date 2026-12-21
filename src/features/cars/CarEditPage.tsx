import { useNavigate, useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCar, useUpdateCar } from "./api";
import { CarForm } from "./CarForm";

export const CarEditPage = (): FunctionComponent => {
	const { carId } = useParams({ from: "/cars/$carId" });
	const id = Number(carId);
	const navigate = useNavigate();
	const { data: car, isPending, error } = useCar(id);
	const updateCar = useUpdateCar(id);

	if (isPending) return <Loader />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div>
			<PageHeader title={car.title} />
			<div className="flex gap-6">
				<CarForm
					submitText="Зберегти"
					defaultValues={{
						client_id: car.client ? String(car.client.id) : "",
						vin: car.vin,
						plate_number: car.plate_number,
						brand: car.brand,
						model: car.model,
						made_year: car.made_year ? String(car.made_year) : "",
					}}
					onSubmit={async (values) => {
						await updateCar.mutateAsync(values);
						await navigate({ to: "/cars" });
					}}
				/>
				<div className="flex-1 rounded bg-white p-6 shadow">
					<h2 className="mb-3 font-semibold">Історія замовлень</h2>
					{car.orders?.length ? (
						<ul className="space-y-2">
							{car.orders.map((order) => (
								<li key={order.id}>
									№{order.id}, {order.planned_date}, {order.status}:{" "}
									{order.complaint}
								</li>
							))}
						</ul>
					) : (
						<p className="text-slate-500">Замовлень ще немає</p>
					)}
				</div>
			</div>
		</div>
	);
};
