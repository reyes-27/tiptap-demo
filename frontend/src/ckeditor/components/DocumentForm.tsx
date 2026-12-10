import BaseEditor from "./BaseEditor"
import { useCreateDocumentCK } from "../hooks"
import { useCreateDocument } from "@/features/documents/hooks"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { type DocumentCKFormData, DocumentCKSchema } from "../schemas"
import { toast } from "sonner"
import { LoaderCircle } from "lucide-react"
import { generateJSON } from "@tiptap/core";
import { normalizePastedHTML } from "@/components/handlers/paste-handler";
import { simpleEditorExtensions } from "@/components/tiptap-templates/simple/simple-editor-extensions"

type DocumentFormProps = {
    defaultValues?:DocumentCKFormData
}

export const DocumentForm = ({defaultValues}:DocumentFormProps) => {

    const mutation = useCreateDocument()
    const {register, control, handleSubmit, formState:{errors, isSubmitting}} = useForm<DocumentCKFormData>({
        resolver:zodResolver(DocumentCKSchema),
        defaultValues:defaultValues,

    })
    const onSubmit = async (payload: DocumentCKFormData) => {
    try {
        const content_json = generateJSON(
            normalizePastedHTML(payload.content_html),
            simpleEditorExtensions
        )
        await mutation.mutateAsync(
            {
                title:payload.title,
                content_json:content_json,
                content_html:payload.content_html
            }
        )
        
        console.log(content_json)
        toast.success("El documento fue creado con éxito")
    } catch (error) {
        console.error("Error al crear el documento", error)
        toast.error("No se pudo crear el documento")
    }
    }

    return (
        <form 
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto mt-8 max-w-4xl space-y-6 px-6"
        >
            <input 
            type="text" 
            {...register('title')} 
            placeholder="Titulo"
            className="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none" />
            {errors.title?.message}
            <Controller
            name="content_html"
            control={control}
            render={({field})=>(
                <BaseEditor 
                {...field}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                />
            )}
            />
            {errors.content_html?.message}
            <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2
                        rounded-full bg-neutral-900 px-6 py-3
                        text-sm font-medium text-white
                        transition-colors hover:bg-neutral-700
                        disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isSubmitting && (
                    <LoaderCircle
                        size={18}
                        className="animate-spin"
                    />
                )}

                {isSubmitting
                    ? defaultValues
                        ? "Creando documento..."
                        : "Guardando cambios..."
                    : defaultValues
                        ? "Crear documento"
                        : "Guardar cambios"}
            </button>
        </form>
    )

    
}