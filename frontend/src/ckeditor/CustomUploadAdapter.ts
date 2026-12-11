import type { FileLoader } from "ckeditor5";

export const createUploadAdapter = (
    loader: FileLoader,
    previews: Map<string, File>,
) => {
    let aborted = false;

    return {
        upload: async () => {
            const file = await loader.file;

            if (!file || aborted) {
                throw new Error("No se pudo preparar la imagen.");
            }

            const url = URL.createObjectURL(file);
            previews.set(url, file);

            return { default: url };
        },

        abort: () => {
            aborted = true;
        },
    };
};