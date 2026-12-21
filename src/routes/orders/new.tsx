import { createFileRoute } from "@tanstack/react-router";
import { OrderCreatePage } from "../../features/orders/OrderCreatePage";

export const Route = createFileRoute("/orders/new")({
	component: OrderCreatePage,
});
