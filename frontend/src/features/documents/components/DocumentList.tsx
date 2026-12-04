import { useGetDocuments } from "../hooks"
import type { DocumentOut } from "../types"
import { DocumentCard } from "./DocumentCard"

export const DocumentList = () => {
    const {data:documents = [], isLoading, isError} = useGetDocuments()

    if (isLoading){
        return<h1>Cargando documents</h1>
    }
    if (isError){
        return <h1>Hubo un problema</h1>
    }
    return(
        <div className="mx-auto mt-12 max-w-6xl px-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">
                    Mis documentos
                </h1>

                <p className="mt-1 text-sm text-neutral-500">
                    Administra y edita tus documentos.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {documents.map((document: DocumentOut) => (
                    <DocumentCard
                        document={document}
                        key={document.id}
                    />
                ))}
            </div>
        </div>
    )
}