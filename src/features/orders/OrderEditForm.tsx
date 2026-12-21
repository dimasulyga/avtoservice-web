import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { Loader } from "../../components/ui/Loader";
import { useEmployees } from "../employees/api";
import { useUpdateOrder } from "./api";
import { orderEditSchema, type OrderEditValues } from "./schema";
import { ORDER_STATUSES, type Order } from "./types";

export const OrderEditForm = ({
	order,
}: {
	order: Order;
}): FunctionComponent => {
	const { data: receptionists } = useEmployees("Майстер-приймальник");
	const updateOrder = useUpdateOrder(order.id);
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<OrderEditValues>({
		resolver: zodResolver(orderEditSchema),
		defaultValues: {
			status: order.status,
			receptionist_id: order.receptionist ? String(order.receptionist.id) : "",
			planned_date: order.planned_date,
			mileage: order.mileage === null ? "" : String(order.mileage),
			complaint: order.complaint,
		},
	});
	const [serverError, setServerError] = useState<unknown>(null);
	const [saved, setSaved] = useState(false);

	const submit = async (values: OrderEditValues): Promise<void> => {
		setServerError(null);
		setSaved(false);
		try {
			await updateOrder.mutateAsync(values);
			setSaved(true);
		} catch (error) {
			applyServerErrors(error, setError);
			setServerError(error);
		}
	};

	if (!receptionists) return <Loader />;

	return (
		<form
			noValidate
			className="rounded bg-white p-6 shadow"
			onSubmit={handleSubmit(submit)}
		>
			<ErrorMessage error={serverError} />
			<div className="grid grid-cols-2 gap-4">
				<FormField error={errors.status?.message} id="status" label="Статус">
					<select className={inputClass} id="status" {...register("status")}>
						{ORDER_STATUSES.map((status) => (
							<option key={status} value={status}>
								{status}
							</option>
						))}
					</select>
				</FormField>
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
					rows={2}
					{...register("complaint")}
				/>
			</FormField>
			<div className="flex items-center gap-4">
				<button
					className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
					disabled={isSubmitting}
					type="submit"
				>
					{isSubmitting ? "Збереження..." : "Зберегти"}
				</button>
				{saved && (
					<span className="text-sm text-green-700">Зміни збережено</span>
				)}
			</div>
		</form>
	);
};
