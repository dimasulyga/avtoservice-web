import { createFileRoute } from "@tanstack/react-router";
import { CarEditPage } from "../../features/cars/CarEditPage";

export const Route = createFileRoute("/cars/$carId")({
	component: CarEditPage,
});
