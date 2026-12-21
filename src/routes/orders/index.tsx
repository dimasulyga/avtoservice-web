import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { OrdersListPage } from "../../features/orders/OrdersListPage";
import { ORDER_STATUSES } from "../../features/orders/types";

const searchSchema = z.object({
	status: z.enum(ORDER_STATUSES).optional().catch(undefined),
});

export const Route = createFileRoute("/orders/")({
	validateSearch: (search) => searchSchema.parse(search),
	component: OrdersListPage,
});
