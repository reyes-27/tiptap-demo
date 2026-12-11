
export const endpoints = {
    documents: {
        get_documents: "/documents/",
        create_documents: "/documents/",
        create_documents_ck: "/documents/ck/",
        create_with_images: "/documents/with-images/",
        update_with_images: (id: string) => `/documents/${id}/with-images/`,

        get_document: (id: string) =>
            `/documents/${id}/`,

        update_document: (id: string) =>
            `/documents/${id}/`,

        delete_document: (id: string) =>
            `/documents/${id}/`,

        generate_pdf: (id: string) =>
            `/documents/${id}/generate_pdf/`,
        upload_image: (id:string) => `/documents/${id}/upload_image/`
    },
    businesses: {
        list: "/businesses/",
        create: "/businesses/",
        categories: "/businesses/categories/",
    },
};
