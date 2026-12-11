import { api } from "@/api/client";
import type { DocumentImageUpload, documentIn } from "./types";
import { endpoints } from "@/app/endpoints";

export const create_document_ck = async (payload:documentIn) => {
    const response = await api.post(endpoints.documents.create_documents_ck, {...payload})
    if (response.status == 200){
        return response.data
    }
}


// CKEditor api.ts — replace the current upload_image function.

export const uploadImage = async (
    documentId: string,
    file: File,
    signal: AbortSignal,
) => {
    const body = new FormData();
    body.append("file", file);

    const { data } = await api.post<DocumentImageUpload>(
        endpoints.documents.upload_image(documentId),
        body,
        { signal },
    );

    return data;
};