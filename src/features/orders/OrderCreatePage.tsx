import { useNavigate } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCreateOrder } from "./api";
import { OrderForm } from "./OrderForm";

export const OrderCreatePage = (): FunctionComponent => {
	const navigate = useNavigate();
	const createOrder = useCreateOrder();

	return (
		<div>
			<PageHeader title="Нове замовлення" />
			<OrderForm
				onSubmit={async (values) => {
					const order = await createOrder.mutateAsync(values);
					await navigate({
						to: "/orders/$orderId",
						params: { orderId: String(order.id) },
					});
				}}
			/>
		</div>
	);
};
