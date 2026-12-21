import { createFileRoute } from "@tanstack/react-router";
import { ServiceEditPage } from "../../features/services/ServiceEditPage";

export const Route = createFileRoute("/services/$serviceId")({
	component: ServiceEditPage,
});
