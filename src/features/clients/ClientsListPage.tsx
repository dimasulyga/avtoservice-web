import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useClients, useDeleteClient } from "./api";

export const ClientsListPage = (): FunctionComponent => {
	const { data: clients, isPending, error } = useClients();
	const deleteClient = useDeleteClient();

	const onDelete = (id: number, name: string): void => {
		if (window.confirm(`Видалити клієнта ${name}?`)) {
			deleteClient.mutate(id);
		}
	};

	return (
		<div>
			<PageHeader
				addLink="/clients/new"
				addText="Новий клієнт"
				title="Клієнти"
			/>
			<ErrorMessage error={error ?? deleteClient.error} />
			{isPending ? (
				<Loader text="Завантаження клієнтів..." />
			) : (
				<table className="w-full overflow-hidden rounded bg-white shadow">
					<thead className="bg-slate-100 text-left text-sm text-slate-600">
						<tr>
							<th className="px-4 py-2">#</th>
							<th className="px-4 py-2">ПІБ</th>
							<th className="px-4 py-2">Телефон</th>
							<th className="px-4 py-2">Email</th>
							<th className="px-4 py-2">Автомобілі</th>
							<th className="px-4 py-2" />
						</tr>
					</thead>
					<tbody>
						{clients?.map((client) => (
							<tr key={client.id} className="border-t border-slate-100">
								<td className="px-4 py-2 text-slate-400">{client.id}</td>
								<td className="px-4 py-2 font-medium">{client.full_name}</td>
								<td className="px-4 py-2">{client.phone}</td>
								<td className="px-4 py-2">{client.email ?? "-"}</td>
								<td className="px-4 py-2">
									{client.cars.map((car) => (
										<span
											key={car.id}
											className="mr-1 rounded bg-slate-100 px-2 py-0.5 text-sm"
										>
											{car.plate_number}
										</span>
									))}
								</td>
								<td className="px-4 py-2 text-right">
									<Link
										className="mr-3 text-blue-600 hover:underline"
										params={{ clientId: String(client.id) }}
										to="/clients/$clientId"
									>
										Редагувати
									</Link>
									<button
										className="text-red-600 hover:underline"
										type="button"
										onClick={() => {
											onDelete(client.id, client.full_name);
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
