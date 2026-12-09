import z from "zod";

export const DocumentCKSchema = z.object({
    title: z.string().trim().min(1, "El titulo es obligatorio"),
    content_html: z.string().min(1, 'El cuerpo del documento es obligatorio')
})


export type DocumentCKFormData = z.infer<typeof DocumentCKSchema> 
