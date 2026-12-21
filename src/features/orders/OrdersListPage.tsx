import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useDeleteOrder, useOrders } from "./api";
import { StatusBadge } from "./StatusBadge";
import { ORDER_STATUSES, type OrderStatus } from "./types";

const tabClass = (active: boolean): string =>
	`rounded px-3 py-1 text-sm ${active ? "bg-slate-800 text-white" : "bg-white text-slate-700 shadow hover:bg-slate-100"}`;

export const OrdersListPage = (): FunctionComponent => {
	const { status } = useSearch({ from: "/orders/" });
	const navigate = useNavigate({ from: "/orders/" });
	const { data: orders, isPending, error } = useOrders(status);
	const deleteOrder = useDeleteOrder();

	const setStatus = (value?: OrderStatus): void => {
		void navigate({ search: { status: value } });
	};

	const onDelete = (id: number): void => {
		if (window.confirm(`Видалити замовлення №${id}?`)) {
			deleteOrder.mutate(id);
		}
	};

	let sum = 0;
	for (const order of orders ?? []) {
		sum += order.total;
	}

	return (
		<div>
			<PageHeader
				addLink="/orders/new"
				addText="Нове замовлення"
				title="Замовлення"
			/>
			<div className="mb-4 flex flex-wrap gap-2">
				<button
					className={tabClass(!status)}
					type="button"
					onClick={() => {
						setStatus();
					}}
				>
					Усі
				</button>
				{ORDER_STATUSES.map((item) => (
					<button
						key={item}
						className={tabClass(status === item)}
						type="button"
						onClick={() => {
							setStatus(item);
						}}
					>
						{item}
					</button>
				))}
			</div>
			<ErrorMessage error={error ?? deleteOrder.error} />
			{isPending ? (
				<Loader text="Завантаження замовлень..." />
			) : (
				<table className="w-full overflow-hidden rounded bg-white shadow">
					<thead className="bg-slate-100 text-left text-sm text-slate-600">
						<tr>
							<th className="px-4 py-2">№</th>
							<th className="px-4 py-2">Дата</th>
							<th className="px-4 py-2">Автомобіль</th>
							<th className="px-4 py-2">Клієнт</th>
							<th className="px-4 py-2">Статус</th>
							<th className="px-4 py-2 text-right">Сума, грн</th>
							<th className="px-4 py-2" />
						</tr>
					</thead>
					<tbody>
						{orders?.map((order) => (
							<tr key={order.id} className="border-t border-slate-100">
								<td className="px-4 py-2 text-slate-400">{order.id}</td>
								<td className="px-4 py-2">{order.planned_date}</td>
								<td className="px-4 py-2">
									<span className="font-medium">{order.car.plate_number}</span>{" "}
									{order.car.brand} {order.car.model}
								</td>
								<td className="px-4 py-2">{order.client?.full_name}</td>
								<td className="px-4 py-2">
									<StatusBadge status={order.status} />
								</td>
								<td className="px-4 py-2 text-right">
									{order.total.toFixed(2)}
								</td>
								<td className="px-4 py-2 text-right">
									<Link
										className="mr-3 text-blue-600 hover:underline"
										params={{ orderId: String(order.id) }}
										to="/orders/$orderId"
									>
										Відкрити
									</Link>
									<button
										className="text-red-600 hover:underline"
										type="button"
										onClick={() => {
											onDelete(order.id);
										}}
									>
										Видалити
									</button>
								</td>
							</tr>
						))}
						{orders?.length === 0 && (
							<tr>
								<td
									className="px-4 py-6 text-center text-slate-500"
									colSpan={7}
								>
									Замовлень з таким статусом немає
								</td>
							</tr>
						)}
					</tbody>
					<tfoot className="border-t border-slate-200 bg-slate-50">
						<tr>
							<td className="px-4 py-2 font-medium" colSpan={5}>
								Разом ({orders?.length ?? 0})
							</td>
							<td className="px-4 py-2 text-right font-medium">
								{sum.toFixed(2)}
							</td>
							<td />
						</tr>
					</tfoot>
				</table>
			)}
		</div>
	);
};
