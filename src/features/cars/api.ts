import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { api, type ApiResponse } from "../../common/api";
import type { CarFormValues } from "./schema";
import type { Car } from "./types";

const toBody = (values: CarFormValues): Record<string, unknown> => ({
	...values,
	client_id: Number(values.client_id),
	made_year: values.made_year ? Number(values.made_year) : null,
});

export const useCars = (): UseQueryResult<Array<Car>> =>
	useQuery({
		queryKey: ["cars"],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Car>>>("/cars");
			return response.data.data;
		},
	});

export const useCar = (id: number): UseQueryResult<Car> =>
	useQuery({
		queryKey: ["cars", id],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Car>>(`/cars/${id}`);
			return response.data.data;
		},
	});

export const useCreateCar = (): UseMutationResult<
	Car,
	Error,
	CarFormValues
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.post<ApiResponse<Car>>(
				"/cars",
				toBody(values)
			);
			return response.data.data;
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["cars"] });
			await queryClient.invalidateQueries({ queryKey: ["clients"] });
		},
	});
};

export const useUpdateCar = (
	id: number
): UseMutationResult<Car, Error, CarFormValues> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.patch<ApiResponse<Car>>(
				`/cars/${id}`,
				toBody(values)
			);
			return response.data.data;
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["cars"] });
			await queryClient.invalidateQueries({ queryKey: ["clients"] });
		},
	});
};

export const useDeleteCar = (): UseMutationResult<unknown, Error, number> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => api.delete(`/cars/${id}`),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cars"] }),
	});
};
