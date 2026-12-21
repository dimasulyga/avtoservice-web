import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { Loader } from "../../components/ui/Loader";
import { useCars } from "../cars/api";
import { useEmployees } from "../employees/api";
import { orderSchema, type OrderFormValues } from "./schema";

type OrderFormProps = {
	onSubmit: (values: OrderFormValues) => Promise<unknown>;
};

export const OrderForm = ({ onSubmit }: OrderFormProps): FunctionComponent => {
	const { data: cars } = useCars();
	const { data: receptionists } = useEmployees("Майстер-приймальник");
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<OrderFormValues>({
		resolver: zodResolver(orderSchema),
		defaultValues: {
			car_id: "",
			receptionist_id: "",
			planned_date: new Date().toISOString().slice(0, 10),
			mileage: "",
			complaint: "",
		},
	});
	const [serverError, setServerError] = useState<unknown>(null);

	const submit = async (values: OrderFormValues): Promise<void> => {
		setServerError(null);
		try {
			await onSubmit(values);
		} catch (error) {
			applyServerErrors(error, setError);
			setServerError(error);
		}
	};

	if (!cars || !receptionists) return <Loader />;

	return (
		<form
			noValidate
			className="max-w-xl rounded bg-white p-6 shadow"
			onSubmit={handleSubmit(submit)}
		>
			<ErrorMessage error={serverError} />
			<FormField error={errors.car_id?.message} id="car_id" label="Автомобіль">
				<select className={inputClass} id="car_id" {...register("car_id")}>
					<option value="">Оберіть автомобіль</option>
					{cars.map((car) => (
						<option key={car.id} value={String(car.id)}>
							{car.plate_number} {car.brand} {car.model} (
							{car.client?.full_name})
						</option>
					))}
				</select>
			</FormField>
			<FormField
				error={errors.receptionist_id?.message}
				id="receptionist_id"
				label="Майстер-приймальник"
			>
				<select
					className={inputClass}
					id="receptionist_id"
					{...register("receptionist_id")}
				>
					<option value="">Не призначено</option>
					{receptionists.map((employee) => (
						<option key={employee.id} value={String(employee.id)}>
							{employee.full_name}
						</option>
					))}
				</select>
			</FormField>
			<div className="grid grid-cols-2 gap-4">
				<FormField
					error={errors.planned_date?.message}
					id="planned_date"
					label="Дата візиту"
				>
					<input
						className={inputClass}
						id="planned_date"
						type="date"
						{...register("planned_date")}
					/>
				</FormField>
				<FormField
					error={errors.mileage?.message}
					id="mileage"
					label="Пробіг, км"
				>
					<input className={inputClass} id="mileage" {...register("mileage")} />
				</FormField>
			</div>
			<FormField
				error={errors.complaint?.message}
				id="complaint"
				label="Скарга клієнта"
			>
				<textarea
					className={inputClass}
					id="complaint"
					rows={3}
					{...register("complaint")}
				/>
			</FormField>
			<button
				className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
				disabled={isSubmitting}
				type="submit"
			>
				{isSubmitting ? "Збереження..." : "Створити замовлення"}
			</button>
		</form>
	);
};
