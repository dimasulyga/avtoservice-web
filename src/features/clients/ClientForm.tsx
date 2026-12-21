import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { clientSchema, type ClientFormValues } from "./schema";

type ClientFormProps = {
	defaultValues?: ClientFormValues;
	submitText: string;
	onSubmit: (values: ClientFormValues) => Promise<unknown>;
};

const empty: ClientFormValues = {
	last_name: "",
	first_name: "",
	phone: "+380",
	email: "",
};

export const ClientForm = ({
	defaultValues = empty,
	submitText,
	onSubmit,
}: ClientFormProps): FunctionComponent => {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ClientFormValues>({
		resolver: zodResolver(clientSchema),
		defaultValues,
	});
	const [serverError, setServerError] = useState<unknown>(null);

	const submit = async (values: ClientFormValues): Promise<void> => {
		setServerError(null);
		try {
			await onSubmit(values);
		} catch (error) {
			applyServerErrors(error, setError);
			setServerError(error);
		}
	};

	return (
		<form
			noValidate
			className="max-w-xl rounded bg-white p-6 shadow"
			onSubmit={handleSubmit(submit)}
		>
			<ErrorMessage error={serverError} />
			<FormField
				error={errors.last_name?.message}
				id="last_name"
				label="Прізвище"
			>
				<input
					className={inputClass}
					id="last_name"
					{...register("last_name")}
				/>
			</FormField>
			<FormField
				error={errors.first_name?.message}
				id="first_name"
				label="Ім'я"
			>
				<input
					className={inputClass}
					id="first_name"
					{...register("first_name")}
				/>
			</FormField>
			<FormField error={errors.phone?.message} id="phone" label="Телефон">
				<input className={inputClass} id="phone" {...register("phone")} />
			</FormField>
			<FormField
				error={errors.email?.message}
				id="email"
				label="Email (необов'язково)"
			>
				<input
					className={inputClass}
					id="email"
					type="email"
					{...register("email")}
				/>
			</FormField>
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
