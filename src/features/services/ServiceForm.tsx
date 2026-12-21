import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { Loader } from "../../components/ui/Loader";
import { useCategories } from "./api";
import { serviceSchema, type ServiceFormValues } from "./schema";

type ServiceFormProps = {
	defaultValues?: ServiceFormValues;
	submitText: string;
	onSubmit: (values: ServiceFormValues) => Promise<unknown>;
};

const empty: ServiceFormValues = {
	category_id: "",
	name: "",
	price: "",
	norm_hours: "",
};

export const ServiceForm = ({
	defaultValues = empty,
	submitText,
	onSubmit,
}: ServiceFormProps): FunctionComponent => {
	const { data: categories } = useCategories();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ServiceFormValues>({
		resolver: zodResolver(serviceSchema),
		defaultValues,
	});
	const [serverError, setServerError] = useState<unknown>(null);

	const submit = async (values: ServiceFormValues): Promise<void> => {
		setServerError(null);
		try {
			await onSubmit(values);
		} catch (error) {
			applyServerErrors(error, setError);
			setServerError(error);
		}
	};

	if (!categories) return <Loader text="Завантаження категорій..." />;

	return (
		<form
			noValidate
			className="max-w-xl rounded bg-white p-6 shadow"
			onSubmit={handleSubmit(submit)}
		>
			<ErrorMessage error={serverError} />
			<FormField
				error={errors.category_id?.message}
				id="category_id"
				label="Категорія"
			>
				<select
					className={inputClass}
					id="category_id"
					{...register("category_id")}
				>
					<option value="">Оберіть категорію</option>
					{categories.map((category) => (
						<option key={category.id} value={String(category.id)}>
							{category.name}
						</option>
					))}
				</select>
			</FormField>
			<FormField error={errors.name?.message} id="name" label="Назва послуги">
				<input className={inputClass} id="name" {...register("name")} />
			</FormField>
			<div className="grid grid-cols-2 gap-4">
				<FormField error={errors.price?.message} id="price" label="Ціна, грн">
					<input className={inputClass} id="price" {...register("price")} />
				</FormField>
				<FormField
					error={errors.norm_hours?.message}
					id="norm_hours"
					label="Нормогодини"
				>
					<input
						className={inputClass}
						id="norm_hours"
						{...register("norm_hours")}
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
