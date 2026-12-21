import { createFileRoute } from "@tanstack/react-router";
import { EmployeeCreatePage } from "../../features/employees/EmployeeCreatePage";

export const Route = createFileRoute("/employees/new")({
	component: EmployeeCreatePage,
});
