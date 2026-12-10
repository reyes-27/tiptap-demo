// hooks.ts
import { useQuery } from "@tanstack/react-query";
import { getBusinessCategories } from "./api";

export function useBusinessCategories() {
    return useQuery({
        queryKey: ["businesses", "categories"],
        queryFn: ({ signal }) => getBusinessCategories(signal),
    });
}