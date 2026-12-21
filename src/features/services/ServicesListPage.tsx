import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { inputClass } from "../../components/ui/FormField";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCategories, useDeleteService, useServices } from "./api";

export const ServicesListPage = (): FunctionComponent => {
	const [categoryId, setCategoryId] = useState<number | undefined>();
	const { data: categories } = useCategories();
	const { data: services, isPending, error } = useServices(categoryId);
	const deleteService = useDeleteService();

	const onDelete = (id: number, name: string): void => {
		if (window.confirm(`Видалити послугу «${name}»?`)) {
			deleteService.mutate(id);
		}
	};

	return (
		<div>
			<PageHeader
				addLink="/services/new"
				addText="Нова послуга"
				title="Послуги"
			/>
			<div className="mb-4 max-w-xs">
				<select
					aria-label="Категорія"
					className={inputClass}
					value={categoryId ?? ""}
					onChange={(event) => {
						setCategoryId(
							event.target.value ? Number(event.target.value) : undefined
						);
					}}
				>
					<option value="">Усі категорії</option>
					{categories?.map((category) => (
						<option key={category.id} value={category.id}>
							{category.name} ({category.services_count})
						</option>
					))}
				</select>
			</div>
			<ErrorMessage error={error ?? deleteService.error} />
			{isPending ? (
				<Loader text="Завантаження послуг..." />
			) : (
				<table className="w-full overflow-hidden rounded bg-white shadow">
					<thead className="bg-slate-100 text-left text-sm text-slate-600">
						<tr>
							<th className="px-4 py-2">Послуга</th>
							<th className="px-4 py-2">Категорія</th>
							<th className="px-4 py-2 text-right">Ціна, грн</th>
							<th className="px-4 py-2 text-right">Нормогодини</th>
							<th className="px-4 py-2" />
						</tr>
					</thead>
					<tbody>
						{services?.map((service) => (
							<tr key={service.id} className="border-t border-slate-100">
								<td className="px-4 py-2 font-medium">{service.name}</td>
								<td className="px-4 py-2">{service.category?.name}</td>
								<td className="px-4 py-2 text-right">
									{service.price.toFixed(2)}
								</td>
								<td className="px-4 py-2 text-right">{service.norm_hours}</td>
								<td className="px-4 py-2 text-right">
									<Link
										className="mr-3 text-blue-600 hover:underline"
										params={{ serviceId: String(service.id) }}
										to="/services/$serviceId"
									>
										Редагувати
									</Link>
									<button
										className="text-red-600 hover:underline"
										type="button"
										onClick={() => {
											onDelete(service.id, service.name);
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
