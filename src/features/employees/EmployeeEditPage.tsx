import { useNavigate, useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useEmployee, useUpdateEmployee } from "./api";
import { EmployeeForm } from "./EmployeeForm";

export const EmployeeEditPage = (): FunctionComponent => {
	const { employeeId } = useParams({ from: "/employees/$employeeId" });
	const id = Number(employeeId);
	const navigate = useNavigate();
	const { data: employee, isPending, error } = useEmployee(id);
	const updateEmployee = useUpdateEmployee(id);

	if (isPending) return <Loader />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div>
			<PageHeader title={employee.full_name} />
			<EmployeeForm
				submitText="Зберегти"
				defaultValues={{
					last_name: employee.last_name,
					first_name: employee.first_name,
					position: employee.position,
					phone: employee.phone,
				}}
				onSubmit={async (values) => {
					await updateEmployee.mutateAsync(values);
					await navigate({ to: "/employees" });
				}}
			/>
		</div>
	);
};
