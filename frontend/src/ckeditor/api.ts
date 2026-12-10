import { api } from "@/api/client";
import type { documentIn } from "./types";
import { endpoints } from "@/app/endpoints";
import { type DocumentPayload } from "@/features/documents/schemas";
export const create_document_ck = async (payload:documentIn) => {
    const response = await api.post(endpoints.documents.create_documents_ck, {...payload})
    if (response.status == 200){
        return response.data
    }
}