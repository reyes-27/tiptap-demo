// api.ts
import { api } from "@/api/client";
import { endpoints } from "@/app/endpoints";
import type { BusinessCategory } from "./types";

export const getBusinessCategories=async(signal?: AbortSignal)=> {
    const { data } = await api.get<BusinessCategory[]>(
        endpoints.businesses.categories,
        { signal },
    );

    return data;
}