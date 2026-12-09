import { useMutation, useQueryClient } from "@tanstack/react-query";
import { create_document_ck } from "./api";
import type { documentIn } from "./types";


export const useCreateDocumentCK = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(payload:documentIn) => create_document_ck(payload),
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:['documents']
            })
        }
    })

}