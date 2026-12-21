import { useNavigate } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { PageHeader } from "../../components/ui/PageHeader";
import { useCreateClient } from "./api";
import { ClientForm } from "./ClientForm";

export const ClientCreatePage = (): FunctionComponent => {
	const navigate = useNavigate();
	const createClient = useCreateClient();

	return (
		<div>
			<PageHeader title="Новий клієнт" />
			<ClientForm
				submitText="Створити"
				onSubmit={async (values) => {
					await createClient.mutateAsync(values);
					await navigate({ to: "/clients" });
				}}
			/>
		</div>
	);
};
