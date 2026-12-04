import { useParams } from "react-router";
import { DocumentForm } from "../components/DocumentForm";
import { useGetDocument } from "../hooks";

export default function EditDocumentPage() {
    const { documentId } = useParams();

    const { data: document, isPending, isError } =
        useGetDocument(documentId ?? "");

    if (isError) return <p>Error al cargar el documento.</p>;
    if (isPending) return <p>Cargando documento...</p>;
    if (!document || !documentId) return null;

    return (
        <DocumentForm
            key={documentId}
            documentId={documentId}
            initialValues={{
                title: document.title,
                content_json: document.content_json,
            }}
            create={false}
        />
    );
}