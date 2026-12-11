import { useState, useRef, useEffect } from "react";
import {
    FileText,
    FileDown,
    Pencil,
    Trash2,
    EllipsisVertical,
    LoaderCircle,
} from "lucide-react";

import { Link } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import axios from "axios";

import {
    useDeleteDocument,
    useGeneratePDF,
    useIsGeneratingPDF,
    PDF_MUTATION_KEY,
} from "../hooks";

import type { ListDocument } from "../schemas";

type DocumentCardProps = {
    document: ListDocument;
};

export const DocumentCard = ({
    document,
}: DocumentCardProps) => {

    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const queryClient = useQueryClient();
    const deleteDocument = useDeleteDocument();
    const generatePDF = useGeneratePDF();
    const isGeneratingPDF = useIsGeneratingPDF();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                !dropdownRef.current?.contains(
                    event.target as Node
                )
            ) {
                setOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        window.document.addEventListener(
            "mousedown",
            handleOutsideClick
        );

        window.document.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            window.document.removeEventListener(
                "mousedown",
                handleOutsideClick
            );

            window.document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, []);

    const handleGeneratePDF = async () => {

        if (queryClient.isMutating({
            mutationKey: PDF_MUTATION_KEY,
            exact: true,
        }) > 0) return;

        setOpen(false);

        const toastId = toast.loading(
            "Generando documento PDF..."
        );

        try {
            const blob = await generatePDF.mutateAsync(
                document.id
            );

            const url = URL.createObjectURL(blob);

            const link =
                window.document.createElement("a");

            link.href = url;
            link.download = `${document.title}.pdf`;

            window.document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

            toast.success(
                "PDF generado correctamente.",
                { id: toastId }
            );

        } catch (error) {

            if (
                axios.isAxiosError(error) &&
                error.response?.status === 429
            ) {
                toast.error(
                    "Demasiadas solicitudes",
                    {
                        id: toastId,
                        description:
                            "Has alcanzado el límite de generación de PDFs. Inténtalo nuevamente en unos momentos.",
                    }
                );

                return;
            }

            toast.error(
                "No se pudo generar el PDF.",
                { id: toastId }
            );
        }
    };

    const handleDelete = async () => {

        setOpen(false);

        if (!window.confirm(
            "¿Deseas eliminar este documento?"
        )) return;

        try {
            await deleteDocument.mutateAsync(document.id);

            toast.success("Documento eliminado.");

        } catch {
            toast.error(
                "No se pudo eliminar el documento."
            );
        }
    };

    const menuItemClass =
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40";

    return (
        <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-300">

            {/* Document icon */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neutral-100">
                <FileText size={22} />
            </div>

            {/* Document information */}
            <div className="min-w-0 flex-1">
                <h2 className="truncate font-semibold text-neutral-900">
                    {document.title}
                </h2>

                <p className="text-xs text-neutral-500">
                    Documento de texto
                </p>
            </div>

            {/* Dropdown */}
            <div
                ref={dropdownRef}
                className="relative shrink-0"
            >
                <button
                    type="button"
                    aria-label="Opciones del documento"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    disabled={deleteDocument.isPending}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black disabled:opacity-40"
                >
                    {generatePDF.isPending ||
                    deleteDocument.isPending ? (
                        <LoaderCircle
                            size={19}
                            className="animate-spin"
                        />
                    ) : (
                        <EllipsisVertical size={19} />
                    )}
                </button>

                {open && (
                    <div className="absolute right-0 top-full z-30 mt-2 w-52 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg">

                        {/* Generate PDF */}
                        <button
                            type="button"
                            disabled={isGeneratingPDF}
                            onClick={handleGeneratePDF}
                            className={menuItemClass}
                        >
                            {isGeneratingPDF ? (
                                <LoaderCircle
                                    size={17}
                                    className="animate-spin"
                                />
                            ) : (
                                <FileDown size={17} />
                            )}

                            {isGeneratingPDF
                                ? "Generando PDF..."
                                : "Generar PDF"}
                        </button>

                        {/* Edit */}
                        <Link
                            to={`/${document.id}/editar`}
                            onClick={() => setOpen(false)}
                            className={menuItemClass}
                        >
                            <Pencil size={17} />
                            Editar en Tiptap
                        </Link>

                        <Link
                            to={`/${document.id}/editar-ck`}
                            onClick={() => setOpen(false)}
                            className={menuItemClass}
                        >
                            <Pencil size={17} />
                            Editar en CKEditor
                        </Link>

                        <div className="my-1 border-t border-neutral-100" />

                        {/* Delete */}
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={
                                deleteDocument.isPending ||
                                isGeneratingPDF
                            }
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50 disabled:opacity-40"
                        >
                            <Trash2 size={17} />
                            Eliminar documento
                        </button>

                    </div>
                )}
            </div>
        </div>
    );
};
