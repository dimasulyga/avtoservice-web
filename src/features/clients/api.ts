import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { api, type ApiResponse } from "../../common/api";
import type { ClientFormValues } from "./schema";
import type { Client } from "./types";

const toBody = (values: ClientFormValues): Record<string, string | null> => ({
	...values,
	email: values.email || null,
});

export const useClients = (): UseQueryResult<Array<Client>> =>
	useQuery({
		queryKey: ["clients"],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Client>>>("/clients");
			return response.data.data;
		},
	});

export const useClient = (id: number): UseQueryResult<Client> =>
	useQuery({
		queryKey: ["clients", id],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Client>>(`/clients/${id}`);
			return response.data.data;
		},
	});

export const useCreateClient = (): UseMutationResult<
	Client,
	Error,
	ClientFormValues
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.post<ApiResponse<Client>>(
				"/clients",
				toBody(values)
			);
			return response.data.data;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clients"] }),
	});
};

export const useUpdateClient = (
	id: number
): UseMutationResult<Client, Error, ClientFormValues> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.patch<ApiResponse<Client>>(
				`/clients/${id}`,
				toBody(values)
			);
			return response.data.data;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clients"] }),
	});
};

export const useDeleteClient = (): UseMutationResult<
	unknown,
	Error,
	number
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => api.delete(`/clients/${id}`),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clients"] }),
	});
};
