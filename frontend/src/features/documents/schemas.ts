import z from "zod";
import type { JSONContent } from "@tiptap/core";

export const DocumentSchema = z.object({
    title: z.string().trim().min(1, "El título es obligatorio"),

    content_json: z.custom<JSONContent>(
        (value) =>
            typeof value === "object" &&
            value !== null &&
            "type" in value &&
            value.type === "doc",
        { message: "Contenido inválido" }
    ),
});

export type DocumentFormData = z.infer<typeof DocumentSchema>;

export type DocumentPayload = DocumentFormData & {
    content_html: string;
};

export type ListDocument = DocumentFormData & {
    id:string
}