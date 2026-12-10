import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createBusiness, getBusinessCategories, getBusinesses } from "./api";
import type { BusinessFilters } from "./types";

const businessListKey = ["businesses", "list"] as const;

export const useBusinessCategories = () =>
    useQuery({
        queryKey: ["businesses", "categories"],
        queryFn: ({ signal }) => getBusinessCategories(signal),
    });

export const useBusinesses = (filters: BusinessFilters = {}) => {
    const normalizedFilters = {
        status: filters.status ?? null,
        categories: [...new Set(filters.categories)].sort(),
    };

    return useQuery({
        queryKey: [...businessListKey, normalizedFilters],
        queryFn: ({ signal }) => getBusinesses(normalizedFilters, signal),
    });
};

export const useCreateBusiness = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createBusiness,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: businessListKey }),
    });
};
