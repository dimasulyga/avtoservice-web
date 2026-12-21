import { createFileRoute } from "@tanstack/react-router";
import { ClientCreatePage } from "../../features/clients/ClientCreatePage";

export const Route = createFileRoute("/clients/new")({
	component: ClientCreatePage,
});
