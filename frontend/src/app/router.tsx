import { createBrowserRouter } from "react-router";
import { BusinessList } from "@/features/businesses/components/BusinessList";
import { DocumentListPage } from "@/features/documents/pages/DocumentListPage";
import { Layout } from "@/layout/Layout";
import EditDocumentPage from "@/features/documents/pages/EditDocumentPage";
import CreateDocumentPage from "../features/documents/pages/CreateDocumentPage";
import { DocumentCreateCKPage } from "@/ckeditor/pages/DocumentCreateCKPage";
export const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: "/",
                Component: DocumentListPage,
            },
            {
                path: "/empresas",
                Component: BusinessList,
            },
            {
                path: "/crear",
                Component: CreateDocumentPage,
            },
            {
                path: "/:documentId/editar",
                Component: EditDocumentPage,
            },
            {
                path:'/crear-ck',
                Component: DocumentCreateCKPage
            }
        ],
    },
]);
