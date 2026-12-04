import { useEditor, EditorContent } from "@tiptap/react";
import type { JSONContent } from "@tiptap/core";

import { editorExtensions } from "./EditorExtensions";
import EditorToolbar from "./EditorToolbar";

import "./editor.css";

interface Props {
  documentId: string;
  content: JSONContent;
  onSave: (content: JSONContent) => void;
}

export default function RichTextEditor({
  documentId,
  content,
  onSave,
}: Props) {
  const editor = useEditor({
    extensions: editorExtensions,
    content,
  });

  if (!editor) return null;

  return (
    <div className="rounded-lg border">

      <EditorToolbar
        editor={editor}
        documentId={documentId}
      />

      <EditorContent editor={editor} />

      <button
        onClick={() => onSave(editor.getJSON())}
      >
        Save document
      </button>

    </div>
  );
}