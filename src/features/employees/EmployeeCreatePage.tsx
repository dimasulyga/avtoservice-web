import { useNavigate } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCreateEmployee } from "./api";
import { EmployeeForm } from "./EmployeeForm";

export const EmployeeCreatePage = (): FunctionComponent => {
	const navigate = useNavigate();
	const createEmployee = useCreateEmployee();

	return (
		<div>
			<PageHeader title="Новий працівник" />
			<EmployeeForm
				submitText="Створити"
				onSubmit={async (values) => {
					await createEmployee.mutateAsync(values);
					await navigate({ to: "/employees" });
				}}
			/>
		</div>
	);
};
