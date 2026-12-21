import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { useEmployees } from "../employees/api";
import { useServices } from "../services/api";
import { useAddOrderService } from "./api";
import { orderItemSchema, type OrderItemValues } from "./schema";

const empty: OrderItemValues = {
	service_id: "",
	mechanic_id: "",
	quantity: "1",
};

export const AddServiceForm = ({
	orderId,
}: {
	orderId: number;
}): FunctionComponent => {
	const { data: services } = useServices();
	const { data: mechanics } = useEmployees("Механік");
	const addService = useAddOrderService(orderId);
	const {
		register,
		handleSubmit,
		setError,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<OrderItemValues>({
		resolver: zodResolver(orderItemSchema),
		defaultValues: empty,
	});

	const submit = async (values: OrderItemValues): Promise<void> => {
		try {
			await addService.mutateAsync(values);
			reset(empty);
		} catch (error) {
			applyServerErrors(error, setError);
		}
	};

	return (
		<form
			noValidate
			className="mt-4 rounded border border-dashed border-slate-300 p-4"
			onSubmit={handleSubmit(submit)}
		>
			<h3 className="mb-3 font-semibold">Додати послугу</h3>
			<ErrorMessage error={addService.error} />
			<div className="grid grid-cols-[2fr_1fr_100px_auto] items-start gap-3">
				<FormField
					error={errors.service_id?.message}
					id="service_id"
					label="Послуга"
				>
					<select
						className={inputClass}
						id="service_id"
						{...register("service_id")}
					>
						<option value="">Оберіть послугу</option>
						{services?.map((service) => (
							<option key={service.id} value={String(service.id)}>
								{service.name}, {service.price.toFixed(2)} грн
							</option>
						))}
					</select>
				</FormField>
				<FormField
					error={errors.mechanic_id?.message}
					id="mechanic_id"
					label="Механік"
				>
					<select
						className={inputClass}
						id="mechanic_id"
						{...register("mechanic_id")}
					>
						<option value="">Не призначено</option>
						{mechanics?.map((employee) => (
							<option key={employee.id} value={String(employee.id)}>
								{employee.full_name}
							</option>
						))}
					</select>
				</FormField>
				<FormField
					error={errors.quantity?.message}
					id="quantity"
					label="Кількість"
				>
					<input
						className={inputClass}
						id="quantity"
						{...register("quantity")}
					/>
				</FormField>
				<button
					className="mt-6 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
					disabled={isSubmitting}
					type="submit"
				>
					Додати
				</button>
			</div>
		</form>
	);
};
