import { useRef } from "react"
import BaseEditor from "./BaseEditor"
import { ClassicEditor } from "ckeditor5"
import { useCreateDocumentCK } from "../hooks"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { type DocumentCKFormData, DocumentCKSchema } from "../schemas"
import { toast } from "sonner"

type DocumentFormProps = {
    defaultValues?:DocumentCKFormData
}

export const DocumentForm = ({defaultValues}:DocumentFormProps) => {

    const editorRef = useRef<ClassicEditor|null>(null)
    const mutation = useCreateDocumentCK()
    const {register, control, handleSubmit, formState:{errors, isSubmitting}} = useForm<DocumentCKFormData>({
        resolver:zodResolver(DocumentCKSchema),
        defaultValues:defaultValues,

    })
    const onSubmit = async (payload: DocumentCKFormData) => {
    try {
        await mutation.mutateAsync(payload)
        toast.success("El documento fue creado con éxito")
    } catch (error) {
        console.error("Error al crear el documento", error)
        toast.error("No se pudo crear el documento")
    }
    }

    
    // const handleClick = () => {
    //     console.log(payload)
    //     mutation.mutateAsync(payload)
    // }

    // const showClipboard = async () => {
    //     console.log(await navigator.clipboard.read())
    // }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" {...register('title')} />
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
            
            <button type="submit" disabled={isSubmitting}>SEND</button>
        </form>
    )

    
}