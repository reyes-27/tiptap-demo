import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";

export const DocumentImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      imageId: {
        default: null,
      },
    };
  },
});

export const editorExtensions = [
  StarterKit,

  DocumentImage.configure({
    allowBase64: false,
  }),

  TableKit.configure({
    table: {
      resizable: true,
    },
  }),

  TextAlign.configure({
    types: ["heading", "paragraph"],
  }),

  TextStyle,
  Color,
];

