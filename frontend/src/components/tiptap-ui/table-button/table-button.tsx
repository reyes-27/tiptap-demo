import { useCurrentEditor } from "@tiptap/react";
import { Table2 } from "lucide-react";

import { Button } from "@/components/tiptap-ui-primitive/button";

export const TableButton = () => {
    const { editor } = useCurrentEditor();

    if (!editor) return null;

    return (
        <Button
            type="button"
            data-style="ghost"
            tooltip="Insertar tabla"
            aria-label="Insertar tabla"
            disabled={!editor.can().insertTable()}
            onClick={() =>
                editor.chain().focus().insertTable({
                    rows: 3,
                    cols: 3,
                    withHeaderRow: true,
                }).run()
            }
        >
            <Table2 className="tiptap-button-icon" />
        </Button>
    );
};