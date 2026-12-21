import { createFileRoute } from "@tanstack/react-router";
import { ClientEditPage } from "../../features/clients/ClientEditPage";

export const Route = createFileRoute("/clients/$clientId")({
	component: ClientEditPage,
});
