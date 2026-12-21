import { useNavigate } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCreateService } from "./api";
import { ServiceForm } from "./ServiceForm";

export const ServiceCreatePage = (): FunctionComponent => {
	const navigate = useNavigate();
	const createService = useCreateService();

	return (
		<div>
			<PageHeader title="Нова послуга" />
			<ServiceForm
				submitText="Створити"
				onSubmit={async (values) => {
					await createService.mutateAsync(values);
					await navigate({ to: "/services" });
				}}
			/>
		</div>
	);
};
