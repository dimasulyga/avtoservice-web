import { createFileRoute } from "@tanstack/react-router";
import { ServiceCreatePage } from "../../features/services/ServiceCreatePage";

export const Route = createFileRoute("/services/new")({
	component: ServiceCreatePage,
});
