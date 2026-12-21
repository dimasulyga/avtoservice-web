import { createFileRoute } from "@tanstack/react-router";
import { EmployeesListPage } from "../../features/employees/EmployeesListPage";

export const Route = createFileRoute("/employees/")({
	component: EmployeesListPage,
});
