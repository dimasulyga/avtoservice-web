import { createFileRoute } from "@tanstack/react-router";
import { CarCreatePage } from "../../features/cars/CarCreatePage";

export const Route = createFileRoute("/cars/new")({
	component: CarCreatePage,
});
