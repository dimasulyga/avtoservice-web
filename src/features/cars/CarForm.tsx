import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { Loader } from "../../components/ui/Loader";
import { useClients } from "../clients/api";
import { carSchema, type CarFormValues } from "./schema";

type CarFormProps = {
	defaultValues?: CarFormValues;
	submitText: string;
	onSubmit: (values: CarFormValues) => Promise<unknown>;
};

const empty: CarFormValues = {
	client_id: "",
	vin: "",
	plate_number: "",
	brand: "",
	model: "",
	made_year: "",
};

export const CarForm = ({
	defaultValues = empty,
	submitText,
	onSubmit,
}: CarFormProps): FunctionComponent => {
	const { data: clients } = useClients();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<CarFormValues>({
		resolver: zodResolver(carSchema),
		defaultValues,
	});
	const [serverError, setServerError] = useState<unknown>(null);

	const submit = async (values: CarFormValues): Promise<void> => {
		setServerError(null);
		try {
			await onSubmit(values);
		} catch (error) {
			applyServerErrors(error, setError);
			setServerError(error);
		}
	};

	// список власників потрібен до першого рендеру select, інакше не підставиться значення
	if (!clients) return <Loader text="Завантаження клієнтів..." />;

	return (
		<form
			noValidate
			className="max-w-xl rounded bg-white p-6 shadow"
			onSubmit={handleSubmit(submit)}
		>
			<ErrorMessage error={serverError} />
			<FormField
				error={errors.client_id?.message}
				id="client_id"
				label="Власник"
			>
				<select
					className={inputClass}
					id="client_id"
					{...register("client_id")}
				>
					<option value="">Оберіть клієнта</option>
					{clients.map((client) => (
						<option key={client.id} value={String(client.id)}>
							{client.full_name} ({client.phone})
						</option>
					))}
				</select>
			</FormField>
			<div className="grid grid-cols-2 gap-4">
				<FormField error={errors.brand?.message} id="brand" label="Марка">
					<input className={inputClass} id="brand" {...register("brand")} />
				</FormField>
				<FormField error={errors.model?.message} id="model" label="Модель">
					<input className={inputClass} id="model" {...register("model")} />
				</FormField>
			</div>
			<FormField error={errors.vin?.message} id="vin" label="VIN">
				<input className={inputClass} id="vin" {...register("vin")} />
			</FormField>
			<div className="grid grid-cols-2 gap-4">
				<FormField
					error={errors.plate_number?.message}
					id="plate_number"
					label="Номер"
				>
					<input
						className={inputClass}
						id="plate_number"
						{...register("plate_number")}
					/>
				</FormField>
				<FormField
					error={errors.made_year?.message}
					id="made_year"
					label="Рік випуску"
				>
					<input
						className={inputClass}
						id="made_year"
						{...register("made_year")}
					/>
				</FormField>
			</div>
			<button
				className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
				disabled={isSubmitting}
				type="submit"
			>
				{isSubmitting ? "Збереження..." : submitText}
			</button>
		</form>
	);
};
