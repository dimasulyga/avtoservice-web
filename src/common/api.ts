import axios, { type AxiosError } from "axios";

type ValidationItem = Record<string, string>;

type ErrorBody = {
	errorType?: string;
	errorMessage?: string;
	errors?: Array<string> | null;
	errorsValidation?: Array<ValidationItem> | null;
};

export type ApiResponse<T> = { message: string; data: T };

export class ApiError extends Error {
	public status: number;
	public fieldErrors: Record<string, string>;

	public constructor(
		message: string,
		status: number,
		fieldErrors: Record<string, string> = {}
	) {
		super(message);
		this.name = "ApiError";
		this.status = status;
		this.fieldErrors = fieldErrors;
	}
}

export const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	headers: { "Content-Type": "application/json" },
	timeout: 10_000,
});

api.interceptors.request.use((config) => {
	const token = import.meta.env.VITE_API_AUTH_TOKEN;
	if (token) {
		config.headers.Authorization = token;
	}
	return config;
});

// усі помилки приводимо до ApiError з текстом і помилками полів
api.interceptors.response.use(
	(response) => response,
	(error: AxiosError<ErrorBody>) => {
		if (!error.response) {
			return Promise.reject(
				new ApiError("Сервер недоступний. Перевірте, чи запущено API.", 0)
			);
		}
		const body = error.response.data;
		const fieldErrors: Record<string, string> = {};
		for (const item of body?.errorsValidation ?? []) {
			Object.assign(fieldErrors, item);
		}
		const message =
			body?.errors?.[0] ??
			body?.errorMessage ??
			`Помилка ${error.response.status}`;
		return Promise.reject(
			new ApiError(message, error.response.status, fieldErrors)
		);
	}
);

export const getErrorMessage = (error: unknown): string => {
	if (error instanceof ApiError) return error.message;
	if (error instanceof Error) return error.message;
	return "Невідома помилка";
};
