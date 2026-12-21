import {
	useMutation,
	useQuery,
	useQueryClient,
	type QueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { api, type ApiResponse } from "../../common/api";
import type {
	OrderEditValues,
	OrderFormValues,
	OrderItemValues,
} from "./schema";
import type { Order, OrderItem } from "./types";

const toId = (value: string): number | null => (value ? Number(value) : null);

const refresh = async (queryClient: QueryClient): Promise<void> => {
	await queryClient.invalidateQueries({ queryKey: ["orders"] });
	await queryClient.invalidateQueries({ queryKey: ["cars"] });
};

export const useOrders = (status?: string): UseQueryResult<Array<Order>> =>
	useQuery({
		queryKey: ["orders", { status }],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Order>>>("/orders", {
				params: status ? { status } : {},
			});
			return response.data.data;
		},
	});

export const useOrder = (id: number): UseQueryResult<Order> =>
	useQuery({
		queryKey: ["orders", id],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Order>>(`/orders/${id}`);
			return response.data.data;
		},
	});

export const useCreateOrder = (): UseMutationResult<
	Order,
	Error,
	OrderFormValues
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.post<ApiResponse<Order>>("/orders", {
				...values,
				car_id: Number(values.car_id),
				receptionist_id: toId(values.receptionist_id),
				mileage: toId(values.mileage),
			});
			return response.data.data;
		},
		onSuccess: () => refresh(queryClient),
	});
};

export const useUpdateOrder = (
	id: number
): UseMutationResult<Order, Error, OrderEditValues> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.patch<ApiResponse<Order>>(`/orders/${id}`, {
				...values,
				receptionist_id: toId(values.receptionist_id),
				mileage: toId(values.mileage),
			});
			return response.data.data;
		},
		onSuccess: () => refresh(queryClient),
	});
};

export const useDeleteOrder = (): UseMutationResult<unknown, Error, number> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => api.delete(`/orders/${id}`),
		onSuccess: () => refresh(queryClient),
	});
};

export const useAddOrderService = (
	orderId: number
): UseMutationResult<OrderItem, Error, OrderItemValues> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.post<ApiResponse<OrderItem>>(
				`/orders/${orderId}/services`,
				{
					service_id: Number(values.service_id),
					mechanic_id: toId(values.mechanic_id),
					quantity: Number(values.quantity),
				}
			);
			return response.data.data;
		},
		onSuccess: () => refresh(queryClient),
	});
};

export const useRemoveOrderService = (
	orderId: number
): UseMutationResult<unknown, Error, number> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (itemId) => api.delete(`/orders/${orderId}/services/${itemId}`),
		onSuccess: () => refresh(queryClient),
	});
};
