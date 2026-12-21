import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "./api";

// помилки полів з бекенду (errorsValidation) показуємо під відповідними полями форми
export const applyServerErrors = <T extends FieldValues>(
	error: unknown,
	setError: UseFormSetError<T>
): void => {
	if (error instanceof ApiError) {
		for (const [field, message] of Object.entries(error.fieldErrors)) {
			setError(field as Path<T>, { type: "server", message });
		}
	}
};
