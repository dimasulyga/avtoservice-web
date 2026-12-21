import { getErrorMessage } from "../../common/api";
import type { FunctionComponent } from "../../common/types";

export const ErrorMessage = ({
	error,
}: {
	error: unknown;
}): FunctionComponent => {
	if (!error) return null;
	return (
		<div
			className="my-3 rounded border border-red-300 bg-red-50 px-4 py-2 text-red-700"
			role="alert"
		>
			{getErrorMessage(error)}
		</div>
	);
};
