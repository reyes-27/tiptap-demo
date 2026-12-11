import { endpoints } from "@/app/endpoints";
import { api } from "../../api/client";
import { type DocumentPayload } from "./schemas";
import type { DocumentCreatedResponse, DocumentDetail } from "./types";



export const get_documents = async () => {
    const response = await api.get(
        endpoints.documents.get_documents
    );

    return response.data;
};

export const get_document = async (id: string) => {
    const response = await api.get<DocumentDetail>(
        endpoints.documents.get_document(id)
    );

    return response.data;
};


export const create_document = async (data: DocumentPayload) => {
    const response = await api.post<DocumentCreatedResponse>(
        endpoints.documents.create_documents,
        data
    );

    return response.data;
};

export const update_document = async (
    id: string,
    data: DocumentPayload
) => {
    const response = await api.put(
        endpoints.documents.update_document(id),
        data
    );

    return response.data;
};

export const delete_document = async (id: string) => {
    const response = await api.delete(
        endpoints.documents.delete_document(id)
    );

    return response.data;
};

export const generate_pdf = async (id: string) => {
    const response = await api.get<Blob>(
        endpoints.documents.generate_pdf(id),
        {
            responseType: "blob",
        }
    );

    return response.data;
};
