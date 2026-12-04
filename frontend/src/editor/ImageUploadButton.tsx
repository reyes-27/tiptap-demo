import { useRef, useState } from "react";
import type { Editor } from "@tiptap/core";
import axios from "axios";

interface Props {
  editor: Editor;
  documentId: string;
}

export default function ImageUploadButton({
  editor,
  documentId,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);

    try {
      const { data } = await axios.post(
        `/api/documents/${documentId}/images/`,
        formData
      );

      editor.chain().focus().insertContent({
        type: "image",
        attrs: {
          src: data.url,
          imageId: data.uuid,
          alt: file.name,
        },
      }).run();

    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";

          if (file) {
            await uploadImage(file);
          }
        }}
      />

      <button
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? "Uploading..." : "Insert image"}
      </button>
    </>
  );
}