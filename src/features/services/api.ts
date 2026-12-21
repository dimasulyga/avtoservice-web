import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { api, type ApiResponse } from "../../common/api";
import type { ServiceFormValues } from "./schema";
import type { Category, Service } from "./types";

const toBody = (values: ServiceFormValues): Record<string, unknown> => ({
	name: values.name,
	category_id: Number(values.category_id),
	price: Number(values.price),
	norm_hours: Number(values.norm_hours),
});

export const useCategories = (): UseQueryResult<Array<Category>> =>
	useQuery({
		queryKey: ["service-categories"],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Category>>>(
				"/service-categories"
			);
			return response.data.data;
		},
	});

export const useServices = (
	categoryId?: number
): UseQueryResult<Array<Service>> =>
	useQuery({
		queryKey: ["services", { categoryId }],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Service>>>("/services", {
				params: categoryId ? { category_id: categoryId } : {},
			});
			return response.data.data;
		},
	});

export const useService = (id: number): UseQueryResult<Service> =>
	useQuery({
		queryKey: ["services", id],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Service>>(`/services/${id}`);
			return response.data.data;
		},
	});

export const useCreateService = (): UseMutationResult<
	Service,
	Error,
	ServiceFormValues
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.post<ApiResponse<Service>>(
				"/services",
				toBody(values)
			);
			return response.data.data;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
	});
};

export const useUpdateService = (
	id: number
): UseMutationResult<Service, Error, ServiceFormValues> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.patch<ApiResponse<Service>>(
				`/services/${id}`,
				toBody(values)
			);
			return response.data.data;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
	});
};

export const useDeleteService = (): UseMutationResult<
	unknown,
	Error,
	number
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => api.delete(`/services/${id}`),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
	});
};
