import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Editor } from "@tiptap/core";
import { useCreateDocument, useUpdateDocument } from "../hooks";
import { DocumentSchema, type DocumentFormData, type DocumentPayload } from "../schemas";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { LoaderCircle } from "lucide-react";

type DocumentFormProps = {
    initialValues?: DocumentFormData;
    documentId?: string;
    create: boolean;
};
export const DocumentForm = ({
    initialValues,
    documentId,
    create,
}: DocumentFormProps) => {

    const editorRef = useRef<Editor | null>(null);
    const createDocument = useCreateDocument();
    const updateDocument = useUpdateDocument();
    const navigate = useNavigate();
    const submittingRef = useRef(false);

    const isPending =
        createDocument.isPending ||
        updateDocument.isPending;
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<DocumentFormData>({
        defaultValues: initialValues ?? {
            title: "",
            content_json: {
                type: "doc",
                content: [{ type: "paragraph" }],
            },
        },
        resolver: zodResolver(DocumentSchema),
    });

    const onSubmit = async (payload: DocumentFormData) => {
    if (!editorRef.current || submittingRef.current) return;

    submittingRef.current = true;

    try {
        const data: DocumentPayload = {
            ...payload,
            content_json: editorRef.current.getJSON(),
            content_html: editorRef.current.getHTML(),
        };

        if (create) {
            const response = await createDocument.mutateAsync(data);

            toast.success("Documento creado exitosamente.");

            navigate(`/${response.id}/editar`, {
                replace: true,
            });

        } else if (documentId) {
            await updateDocument.mutateAsync({
                id: documentId,
                payload: data,
            });

            toast.success("Cambios guardados exitosamente.");
        }

    } catch (error) {
        console.error(error);

        toast.error(
            create
                ? "No se pudo crear el documento."
                : "No se pudieron guardar los cambios."
        );

    } finally {
        submittingRef.current = false;
    }
};

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto mt-8 max-w-4xl space-y-6 px-6"
        >
            <input
                {...register("title")}
                placeholder="Título del documento"
                className="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none"
            />

            {errors.title && (
                <p className="text-sm text-red-500">
                    {errors.title.message}
                </p>
            )}

            <Controller
                name="content_json"
                control={control}
                render={({ field }) => (
                    <SimpleEditor
                        content={field.value}
                        onChange={field.onChange}
                        onReady={(editor) => {
                            editorRef.current = editor;
                        }}
                    />
                )}
            />

            {errors.content_json?.message && (
                <p className="text-sm text-red-500">
                    {/* {errors.content_json.message} */}
                </p>
            )}

            <button
                type="submit"
                disabled={isPending}
                className="flex items-center justify-center gap-2
                        rounded-full bg-neutral-900 px-6 py-3
                        text-sm font-medium text-white
                        transition-colors hover:bg-neutral-700
                        disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isPending && (
                    <LoaderCircle
                        size={18}
                        className="animate-spin"
                    />
                )}

                {isPending
                    ? create
                        ? "Creando documento..."
                        : "Guardando cambios..."
                    : create
                        ? "Crear documento"
                        : "Guardar cambios"}
            </button>
        </form>
    );
};