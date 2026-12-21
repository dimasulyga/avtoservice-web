import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { api, type ApiResponse } from "../../common/api";
import type { EmployeeFormValues } from "./schema";
import type { Employee } from "./types";

export const useEmployees = (
	position?: string
): UseQueryResult<Array<Employee>> =>
	useQuery({
		queryKey: ["employees", { position }],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Employee>>>(
				"/employees",
				{
					params: position ? { position } : {},
				}
			);
			return response.data.data;
		},
	});

export const useEmployee = (id: number): UseQueryResult<Employee> =>
	useQuery({
		queryKey: ["employees", id],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Employee>>(`/employees/${id}`);
			return response.data.data;
		},
	});

export const useCreateEmployee = (): UseMutationResult<
	Employee,
	Error,
	EmployeeFormValues
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.post<ApiResponse<Employee>>(
				"/employees",
				values
			);
			return response.data.data;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["employees"] }),
	});
};

export const useUpdateEmployee = (
	id: number
): UseMutationResult<Employee, Error, EmployeeFormValues> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values) => {
			const response = await api.patch<ApiResponse<Employee>>(
				`/employees/${id}`,
				values
			);
			return response.data.data;
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["employees"] }),
	});
};

export const useDeleteEmployee = (): UseMutationResult<
	unknown,
	Error,
	number
> => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => api.delete(`/employees/${id}`),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["employees"] }),
	});
};
