import { useNavigate, useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { Loader } from "../../components/ui/Loader";
import { PageHeader } from "../../components/ui/PageHeader";
import { useClient, useUpdateClient } from "./api";
import { ClientForm } from "./ClientForm";

export const ClientEditPage = (): FunctionComponent => {
	const { clientId } = useParams({ from: "/clients/$clientId" });
	const id = Number(clientId);
	const navigate = useNavigate();
	const { data: client, isPending, error } = useClient(id);
	const updateClient = useUpdateClient(id);

	if (isPending) return <Loader />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div>
			<PageHeader title={`Клієнт: ${client.full_name}`} />
			<ClientForm
				submitText="Зберегти"
				defaultValues={{
					last_name: client.last_name,
					first_name: client.first_name,
					phone: client.phone,
					email: client.email ?? "",
				}}
				onSubmit={async (values) => {
					await updateClient.mutateAsync(values);
					await navigate({ to: "/clients" });
				}}
			/>
		</div>
	);
};
