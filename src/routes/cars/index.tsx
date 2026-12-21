import { createFileRoute } from "@tanstack/react-router";
import { CarsListPage } from "../../features/cars/CarsListPage";

export const Route = createFileRoute("/cars/")({
	component: CarsListPage,
});
