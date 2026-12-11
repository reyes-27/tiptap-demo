import { useEffect, useRef } from "react";
import { FileRepository, PendingActions, type ClassicEditor } from "ckeditor5";
import { useQueryClient } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { api } from "@/api/client";
import { endpoints } from "@/app/endpoints";
import { createUploadAdapter } from "../CustomUploadAdapter";
import { DocumentCKSchema, type DocumentCKFormData } from "../schemas";
import BaseEditor from "./BaseEditor";

type DocumentFormProps = {
    defaultValues?: DocumentCKFormData;
    documentId?: string;
};

export const DocumentForm = ({ defaultValues, documentId }: DocumentFormProps) => {
    const queryClient = useQueryClient();
    const editorRef = useRef<ClassicEditor | null>(null);
    const previews = useRef(new Map<string, File>());

    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<DocumentCKFormData>({
        resolver: zodResolver(DocumentCKSchema),
        defaultValues: defaultValues ?? { title: "", content_html: "" },
    });

    useEffect(() => {
        const files = previews.current;
        return () => {
            for (const url of files.keys()) URL.revokeObjectURL(url);
            files.clear();
        };
    }, []);

    const onEditorReady = (editor: ClassicEditor) => {
        editorRef.current = editor;
        editor.plugins.get(FileRepository).createUploadAdapter = (loader) =>
            createUploadAdapter(loader, previews.current);
    };

    const onSubmit = async ({ title, content_html }: DocumentCKFormData) => {
        const editor = editorRef.current;

        if (editor?.plugins.get(PendingActions).hasAny) {
            toast.error("Espera a que se preparen las imágenes.");
            return;
        }

        try {
            const html = editor?.getData() ?? content_html;
            const parsed = new DOMParser().parseFromString(html, "text/html");
            const localUrls = new Set(
                Array.from(
                    parsed.querySelectorAll<HTMLImageElement>('img[src^="blob:"]'),
                    (img) => img.src,
                ),
            );

            const body = new FormData();
            body.append("title", title);
            body.append("content_html", html);

            for (const url of localUrls) {
                const file = previews.current.get(url);
                if (!file) throw new Error("Falta una imagen del documento.");
                body.append("images", file);
            }

            const endpoint = documentId
                ? endpoints.documents.update_with_images(documentId)
                : endpoints.documents.create_with_images;
            const { data } = await api.post<DocumentCKFormData & { id: string }>(endpoint, body);

            if (documentId) {
                reset({ title: data.title, content_html: data.content_html });
                for (const url of previews.current.keys()) URL.revokeObjectURL(url);
                previews.current.clear();
            }

            void queryClient.invalidateQueries({ queryKey: ["documents"] });
            toast.success(documentId ? "Cambios guardados" : "El documento fue creado con éxito");
        } catch (error) {
            console.error("Error al guardar el documento", error);
            toast.error("No se pudo guardar el documento");
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto mt-8 max-w-4xl space-y-6 px-6"
        >
            <input
                {...register("title")}
                placeholder="Título"
                aria-label="Título"
                readOnly={isSubmitting}
                className="w-full rounded-xl border border-neutral-200 px-4 py-3"
            />
            {errors.title?.message}

            <Controller
                name="content_html"
                control={control}
                render={({ field }) => (
                    <BaseEditor
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        onEditorReady={onEditorReady}
                        disabled={isSubmitting}
                    />
                )}
            />
            {errors.content_html?.message}

            <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
            >
                {isSubmitting ? "Guardando…" : documentId ? "Guardar cambios" : "Guardar documento"}
            </button>
        </form>
    );
};
