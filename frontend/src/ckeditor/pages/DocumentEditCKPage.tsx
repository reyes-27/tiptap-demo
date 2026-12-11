import { useParams } from "react-router";
import { useGetDocument } from "@/features/documents/hooks";
import { DocumentForm } from "../components/DocumentForm";

export const DocumentEditCKPage = () => {
    const { documentId } = useParams();
    const { data: document, isPending, isError } = useGetDocument(documentId ?? "");

    if (!documentId || isError) {
        return <p role="alert" className="mx-auto mt-8 max-w-4xl px-6">No se pudo cargar el documento.</p>;
    }

    if (isPending) {
        return <p role="status" className="mx-auto mt-8 max-w-4xl px-6">Cargando documento…</p>;
    }

    return (
        <DocumentForm
            key={documentId}
            documentId={documentId}
            defaultValues={{
                title: document.title,
                content_html: document.content_html,
            }}
        />
    );
};
