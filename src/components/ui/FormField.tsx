import type { FunctionComponent } from "../../common/types";

type FormFieldProps = {
	id: string;
	label: string;
	error?: string;
	children: React.ReactNode;
};

export const FormField = ({
	id,
	label,
	error,
	children,
}: FormFieldProps): FunctionComponent => (
	<div className="mb-4">
		<label
			className="mb-1 block text-sm font-medium text-slate-700"
			htmlFor={id}
		>
			{label}
		</label>
		{children}
		{error && <p className="mt-1 text-sm text-red-600">{error}</p>}
	</div>
);

export const inputClass =
	"w-full rounded border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none";
