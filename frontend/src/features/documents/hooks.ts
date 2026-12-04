import {
    useQuery,
    useMutation,
    useQueryClient,
    useIsMutating,
} from "@tanstack/react-query";

import {
    get_documents,
    get_document,
    create_document,
    update_document,
    delete_document,
    generate_pdf,
} from "./api";

import type { DocumentPayload } from "./schemas";

export const PDF_MUTATION_KEY = ["generate-pdf"];

// LIST
export const useGetDocuments = () => {
    return useQuery({
        queryKey: ["documents"],
        queryFn: get_documents,
    });
};


// RETRIEVE
export const useGetDocument = (id: string) => {
    return useQuery({
        queryKey: ["documents", id],
        queryFn: () => get_document(id),
        enabled: !!id,
    });
};


// CREATE
export const useCreateDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: create_document,

        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: ["documents"],
            }),
    });
};


// UPDATE
export const useUpdateDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: DocumentPayload;
        }) => update_document(id, payload),

        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: ["documents"],
            }),
    });
};


// DELETE
export const useDeleteDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: delete_document,

        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: ["documents"],
            }),
    });
};


export const useGeneratePDF = () => {
    return useMutation({
        mutationKey: PDF_MUTATION_KEY,
        mutationFn: generate_pdf,
        retry: false,
    });
};

export const useIsGeneratingPDF = () => {
    return useIsMutating({
        mutationKey: PDF_MUTATION_KEY,
        exact: true,
    }) > 0;
};