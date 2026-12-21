import axios, { type AxiosError } from "axios";
import { getToken, useAuthStore } from "../store/auth";

type ValidationItem = Record<string, string>;

type ErrorBody = {
	errorType?: string;
	errorMessage?: string;
	errors?: Array<string> | null;
	errorsValidation?: Array<ValidationItem> | null;
};

export type ApiResponse<T> = { message: string; data: T };

const statusText: Record<number, string> = {
	400: "Перевірте введені дані",
	401: "Потрібно увійти в систему",
	403: "Недостатньо прав для цієї дії",
	404: "Запис не знайдено",
	409: "Такий запис уже існує",
};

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
	const token = getToken();
	if (token) {
		config.headers.Authorization = token;
	}
	return config;
});

// бекенд після кожного запиту з токеном повертає новий у заголовку token
// усі помилки приводимо до ApiError з текстом і помилками полів
api.interceptors.response.use(
	(response) => {
		const newToken = response.headers["token"] as string | undefined;
		if (newToken && useAuthStore.getState().token) {
			useAuthStore.getState().setToken(newToken);
		}
		return response;
	},
	(error: AxiosError<ErrorBody>) => {
		if (error.response?.status === 401 && useAuthStore.getState().token) {
			useAuthStore.getState().logout();
		}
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
		const { status } = error.response;
		const serverText = body?.errors?.[0] ?? body?.errorMessage;
		const text = statusText[status] ?? `Помилка ${status}`;
		const message = serverText ? `${text} (${serverText})` : text;
		return Promise.reject(new ApiError(message, status, fieldErrors));
	}
);

export const getErrorMessage = (error: unknown): string => {
	if (error instanceof ApiError) return error.message;
	if (error instanceof Error) return error.message;
	return "Невідома помилка";
};
