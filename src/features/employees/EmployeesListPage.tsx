import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useDeleteEmployee, useEmployees } from "./api";

export const EmployeesListPage = (): FunctionComponent => {
	const { data: employees, isPending, error } = useEmployees();
	const deleteEmployee = useDeleteEmployee();

	const onDelete = (id: number, name: string): void => {
		if (window.confirm(`Видалити працівника ${name}?`)) {
			deleteEmployee.mutate(id);
		}
	};

	return (
		<div>
			<PageHeader
				addLink="/employees/new"
				addText="Новий працівник"
				title="Працівники"
			/>
			<ErrorMessage error={error ?? deleteEmployee.error} />
			{isPending ? (
				<Loader text="Завантаження працівників..." />
			) : (
				<table className="w-full overflow-hidden rounded bg-white shadow">
					<thead className="bg-slate-100 text-left text-sm text-slate-600">
						<tr>
							<th className="px-4 py-2">ПІБ</th>
							<th className="px-4 py-2">Посада</th>
							<th className="px-4 py-2">Телефон</th>
							<th className="px-4 py-2">Працює з</th>
							<th className="px-4 py-2" />
						</tr>
					</thead>
					<tbody>
						{employees?.map((employee) => (
							<tr key={employee.id} className="border-t border-slate-100">
								<td className="px-4 py-2 font-medium">{employee.full_name}</td>
								<td className="px-4 py-2">{employee.position}</td>
								<td className="px-4 py-2">{employee.phone}</td>
								<td className="px-4 py-2">{employee.hire_date}</td>
								<td className="px-4 py-2 text-right">
									<Link
										className="mr-3 text-blue-600 hover:underline"
										params={{ employeeId: String(employee.id) }}
										to="/employees/$employeeId"
									>
										Редагувати
									</Link>
									<button
										className="text-red-600 hover:underline"
										type="button"
										onClick={() => {
											onDelete(employee.id, employee.full_name);
										}}
									>
										Видалити
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
};
