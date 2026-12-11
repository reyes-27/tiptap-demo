import { type JSONContent } from "@tiptap/core"

export type DocumentOut = {
    id:string,
    title:string,
    content_json: JSONContent,
    created_at:string,
    updated_at:string
}

export type DocumentDetail = DocumentOut & {
    content_html: string;
};

export type DocumentCreatedResponse = {
    id: string;
    message: string;
};
