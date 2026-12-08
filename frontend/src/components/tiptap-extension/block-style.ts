import { Extension } from "@tiptap/core";

const properties = [
    "background-color",
    "padding",
    "margin-top",
    "margin-bottom",
    "border-width",
    "border-style",
    "border-color",
    "line-height",
];

export const BlockStyle = Extension.create({
    name: "blockStyle",

    addGlobalAttributes() {
        return [
            {
                types: [
                    "paragraph",
                    "heading",
                    "blockquote",
                ],

                attributes: Object.fromEntries(
                    properties.map((property) => [
                        property,
                        {
                            default: null,

                            parseHTML: (element: HTMLElement) =>
                                element.style.getPropertyValue(property) || null,

                            renderHTML: (attributes: Record<string, unknown>) =>
                                attributes[property]
                                    ? {
                                        style: `${property}: ${attributes[property]}`,
                                    }
                                    : {},
                        },
                    ])
                ),
            },
        ];
    },
});