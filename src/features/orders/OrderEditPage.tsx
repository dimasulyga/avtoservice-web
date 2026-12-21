import { Link, useNavigate, useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { AddServiceForm } from "./AddServiceForm";
import { useDeleteOrder, useOrder, useRemoveOrderService } from "./api";
import { OrderEditForm } from "./OrderEditForm";
import { StatusBadge } from "./StatusBadge";

const formatDate = (value: string | null): string =>
	value ? new Date(value).toLocaleString("uk-UA") : "-";

export const OrderEditPage = (): FunctionComponent => {
	const { orderId } = useParams({ from: "/orders/$orderId" });
	const id = Number(orderId);
	const navigate = useNavigate();
	const { data: order, isPending, error } = useOrder(id);
	const removeService = useRemoveOrderService(id);
	const deleteOrder = useDeleteOrder();

	if (isPending) return <Loader text="Завантаження замовлення..." />;
	if (error) return <ErrorMessage error={error} />;

	const closed = order.status === "Видано" || order.status === "Скасовано";

	const onDelete = async (): Promise<void> => {
		if (!window.confirm(`Видалити замовлення №${order.id}?`)) return;
		await deleteOrder.mutateAsync(order.id);
		await navigate({ to: "/orders" });
	};

	return (
		<div>
			<div className="mb-6 flex items-center justify-between">
				<h1 className="flex items-center gap-3 text-2xl font-bold text-slate-800">
					Замовлення №{order.id} <StatusBadge status={order.status} />
				</h1>
				<button
					className="rounded border border-red-300 px-4 py-2 text-red-600 hover:bg-red-50"
					type="button"
					onClick={() => void onDelete().catch(() => undefined)}
				>
					Видалити замовлення
				</button>
			</div>
			<ErrorMessage error={deleteOrder.error} />
			<div className="mb-6 grid grid-cols-[2fr_1fr] gap-6">
				<OrderEditForm order={order} />
				<div className="rounded bg-white p-6 shadow">
					<h2 className="mb-3 font-semibold">Автомобіль і клієнт</h2>
					<p>
						<Link
							className="font-medium text-blue-600 hover:underline"
							params={{ carId: String(order.car.id) }}
							to="/cars/$carId"
						>
							{order.car.plate_number}
						</Link>{" "}
						{order.car.brand} {order.car.model}
					</p>
					<p className="mb-4">
						{order.client?.full_name}, {order.client?.phone}
					</p>
					<p className="text-sm text-slate-600">
						Створено: {formatDate(order.created_at)}
					</p>
					<p className="text-sm text-slate-600">
						Видано: {formatDate(order.completed_at)}
					</p>
				</div>
			</div>
			<div className="rounded bg-white p-6 shadow">
				<h2 className="mb-3 font-semibold">Роботи</h2>
				<ErrorMessage error={removeService.error} />
				<table className="w-full">
					<thead className="text-left text-sm text-slate-600">
						<tr>
							<th className="py-2">Послуга</th>
							<th className="py-2">Механік</th>
							<th className="py-2 text-right">Ціна</th>
							<th className="py-2 text-right">К-сть</th>
							<th className="py-2 text-right">Сума</th>
							<th />
						</tr>
					</thead>
					<tbody>
						{order.services.map((item) => (
							<tr key={item.id} className="border-t border-slate-100">
								<td className="py-2">{item.service.name}</td>
								<td className="py-2">{item.mechanic?.full_name ?? "-"}</td>
								<td className="py-2 text-right">{item.price.toFixed(2)}</td>
								<td className="py-2 text-right">{item.quantity}</td>
								<td className="py-2 text-right">{item.sum.toFixed(2)}</td>
								<td className="py-2 text-right">
									{!closed && (
										<button
											className="text-red-600 hover:underline"
											type="button"
											onClick={() => {
												removeService.mutate(item.id);
											}}
										>
											Прибрати
										</button>
									)}
								</td>
							</tr>
						))}
						{order.services.length === 0 && (
							<tr>
								<td className="py-4 text-slate-500" colSpan={6}>
									Послуги ще не додано
								</td>
							</tr>
						)}
					</tbody>
					<tfoot>
						<tr className="border-t-2 border-slate-200 font-semibold">
							<td className="py-2" colSpan={4}>
								Разом до сплати
							</td>
							<td className="py-2 text-right">{order.total.toFixed(2)} грн</td>
							<td />
						</tr>
					</tfoot>
				</table>
				{!closed && <AddServiceForm orderId={order.id} />}
			</div>
		</div>
	);
};
