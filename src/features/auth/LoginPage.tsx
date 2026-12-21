import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { api, ApiError, type ApiResponse } from "../../common/api";
import { applyServerErrors } from "../../common/forms";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { FormField, inputClass } from "../../components/ui/FormField";
import { useAuthStore } from "../../store/auth";

const loginSchema = z.object({
	email: z.string().trim().email("Невірний формат email"),
	password: z.string().min(4, "Пароль від 4 символів"),
});

type LoginValues = z.infer<typeof loginSchema>;

export const LoginPage = (): FunctionComponent => {
	const { redirect } = useSearch({ from: "/login" });
	const navigate = useNavigate();
	const login = useAuthStore((state) => state.login);
	const [serverError, setServerError] = useState<unknown>(null);
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<LoginValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: { email: "", password: "" },
	});

	const submit = async (values: LoginValues): Promise<void> => {
		setServerError(null);
		try {
			const response = await api.post<ApiResponse<string>>(
				"/auth/login",
				values
			);
			login(response.data.data, values.email);
			await navigate({ to: redirect ?? "/orders" });
		} catch (error) {
			applyServerErrors(error, setError);
			setServerError(
				error instanceof ApiError && error.status === 404
					? new Error("Невірний email або пароль")
					: error
			);
		}
	};

	return (
		<div className="mx-auto mt-16 max-w-sm">
			<h1 className="mb-1 text-center text-2xl font-bold text-slate-800">
				Вхід до системи
			</h1>
			<p className="mb-6 text-center text-slate-500">Автосервіс</p>
			<form
				noValidate
				className="rounded bg-white p-6 shadow"
				onSubmit={handleSubmit(submit)}
			>
				<ErrorMessage error={serverError} />
				<FormField error={errors.email?.message} id="email" label="Email">
					<input
						autoComplete="username"
						className={inputClass}
						id="email"
						type="email"
						{...register("email")}
					/>
				</FormField>
				<FormField
					error={errors.password?.message}
					id="password"
					label="Пароль"
				>
					<input
						autoComplete="current-password"
						className={inputClass}
						id="password"
						type="password"
						{...register("password")}
					/>
				</FormField>
				<button
					className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
					disabled={isSubmitting}
					type="submit"
				>
					{isSubmitting ? "Вхід..." : "Увійти"}
				</button>
			</form>
		</div>
	);
};
