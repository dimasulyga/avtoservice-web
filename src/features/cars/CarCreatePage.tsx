import { useNavigate } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCreateCar } from "./api";
import { CarForm } from "./CarForm";

export const CarCreatePage = (): FunctionComponent => {
	const navigate = useNavigate();
	const createCar = useCreateCar();

	return (
		<div>
			<PageHeader title="Новий автомобіль" />
			<CarForm
				submitText="Створити"
				onSubmit={async (values) => {
					await createCar.mutateAsync(values);
					await navigate({ to: "/cars" });
				}}
			/>
		</div>
	);
};
