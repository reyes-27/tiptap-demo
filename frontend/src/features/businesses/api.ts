import { api } from "@/api/client";
import { endpoints } from "@/app/endpoints";
import type {
    BusinessCategory,
    BusinessFilters,
    BusinessListItem,
    CreateBusinessPayload,
    CreateBusinessResponse,
} from "./types";

export const getBusinessCategories = async (signal?: AbortSignal) => {
    const { data } = await api.get<BusinessCategory[]>(
        endpoints.businesses.categories,
        { signal },
    );

    return data;
};

export const getBusinesses = async (
    filters: BusinessFilters = {},
    signal?: AbortSignal,
) => {
    const params = new URLSearchParams();

    if (filters.status) {
        params.set("status", filters.status);
    }

    for (const categoryId of filters.categories ?? []) {
        params.append("categories", categoryId);
    }

    const { data } = await api.get<BusinessListItem[]>(
        endpoints.businesses.list,
        { params, signal },
    );

    return data;
};

export const createBusiness = async (payload: CreateBusinessPayload) => {
    const { data } = await api.post<CreateBusinessResponse>(
        endpoints.businesses.create,
        { ...payload, status: payload.status ?? "AC" },
    );

    return data;
};
