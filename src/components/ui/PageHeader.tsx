import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";

type PageHeaderProps = {
	title: string;
	addLink?: string;
	addText?: string;
};

export const PageHeader = ({
	title,
	addLink,
	addText = "Додати",
}: PageHeaderProps): FunctionComponent => (
	<div className="mb-6 flex items-center justify-between">
		<h1 className="text-2xl font-bold text-slate-800">{title}</h1>
		{addLink && (
			<Link
				className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
				to={addLink}
			>
				{addText}
			</Link>
		)}
	</div>
);
