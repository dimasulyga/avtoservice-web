import type { FunctionComponent } from "../../common/types";
import type { OrderStatus } from "./types";

const colors: Record<OrderStatus, string> = {
	Записано: "bg-slate-100 text-slate-700",
	Прийнято: "bg-sky-100 text-sky-800",
	"В роботі": "bg-amber-100 text-amber-800",
	Готово: "bg-green-100 text-green-800",
	Видано: "bg-emerald-600 text-white",
	Скасовано: "bg-red-100 text-red-700",
};

export const StatusBadge = ({
	status,
}: {
	status: OrderStatus;
}): FunctionComponent => (
	<span className={`rounded px-2 py-0.5 text-sm ${colors[status]}`}>
		{status}
	</span>
);
