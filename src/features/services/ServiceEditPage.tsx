import { useNavigate, useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useService, useUpdateService } from "./api";
import { ServiceForm } from "./ServiceForm";

export const ServiceEditPage = (): FunctionComponent => {
	const { serviceId } = useParams({ from: "/services/$serviceId" });
	const id = Number(serviceId);
	const navigate = useNavigate();
	const { data: service, isPending, error } = useService(id);
	const updateService = useUpdateService(id);

	if (isPending) return <Loader />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div>
			<PageHeader title={service.name} />
			<ServiceForm
				submitText="Зберегти"
				defaultValues={{
					category_id: service.category ? String(service.category.id) : "",
					name: service.name,
					price: String(service.price),
					norm_hours: String(service.norm_hours),
				}}
				onSubmit={async (values) => {
					await updateService.mutateAsync(values);
					await navigate({ to: "/services" });
				}}
			/>
		</div>
	);
};
