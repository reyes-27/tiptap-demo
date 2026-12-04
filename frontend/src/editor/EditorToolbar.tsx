import { useEditorState } from "@tiptap/react";
import type { Editor } from "@tiptap/core";
import ImageUploadButton from "./ImageUploadButton";

interface Props {
  editor: Editor;
  documentId: string;
}

export default function EditorToolbar({
  editor,
  documentId,
}: Props) {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
    }),
  });

  return (
    <div className="flex flex-wrap gap-3 border-b p-3">

      <button
        aria-pressed={state.bold}
        onClick={() =>
          editor.chain().focus().toggleBold().run()
        }
      >
        Bold
      </button>

      <button
        aria-pressed={state.italic}
        onClick={() =>
          editor.chain().focus().toggleItalic().run()
        }
      >
        Italic
      </button>

      <button onClick={() =>
        editor.chain().focus()
          .toggleHeading({ level: 1 }).run()
      }>
        H1
      </button>

      <button onClick={() =>
        editor.chain().focus().toggleBulletList().run()
      }>
        List
      </button>

      <button onClick={() =>
        editor.chain().focus().insertTable({
          rows: 3,
          cols: 3,
          withHeaderRow: true,
        }).run()
      }>
        Table
      </button>

      <ImageUploadButton
        editor={editor}
        documentId={documentId}
      />

    </div>
  );
}