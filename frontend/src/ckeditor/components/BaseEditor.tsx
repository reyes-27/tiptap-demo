import { CKEditor } from '@ckeditor/ckeditor5-react';

import {
    Alignment, Autoformat, AutoImage, AutoLink, BlockQuote, Bold, Bookmark,
    ClassicEditor, Code, CodeBlock, Essentials, FindAndReplace,
    FontBackgroundColor, FontColor, FontFamily, FontSize, Fullscreen,
    GeneralHtmlSupport, Heading, Highlight, HorizontalLine, Image, ImageCaption,
    ImageInsertViaUrl, ImageResize, ImageStyle, ImageTextAlternative,
    ImageToolbar, Indent, IndentBlock, Italic, Link, LinkImage, List,
    ListProperties, PageBreak, Paragraph, PasteFromOffice, RemoveFormat,
    SelectAll, ShowBlocks, SourceEditing, SpecialCharacters,
    SpecialCharactersEssentials, Strikethrough, Subscript, Superscript,
    Table, TableCaption, TableCellProperties, TableColumnResize, TableLayout,
    TableProperties, TableToolbar, TodoList, Underline, WordCount, ImageUpload, PendingActions,
    
} from "ckeditor5";
import translations from "ckeditor5/translations/es.js";
import 'ckeditor5/ckeditor5.css';
import '@/ckeditor/styles/ckeditor.css'

type BaseEditorProps = {
    disabled?: boolean;
    value?: string;
    onChange?: (html: string) => void;
    onBlur?: () => void;
    onEditorReady?: (editor:ClassicEditor)=>void
}

const textStyles = [
    "color", "background-color", "font-family", "font-size", "font-weight",
    "font-style", "line-height", "letter-spacing", "word-spacing", "white-space",
    "text-decoration", "text-decoration-color", "text-decoration-style",
    "text-transform", "vertical-align",
];

const blockStyles = [
    "text-align", "text-indent", "margin", "margin-top", "margin-right",
    "margin-bottom", "margin-left", "padding", "padding-top", "padding-right",
    "padding-bottom", "padding-left", "border", "border-top", "border-right",
    "border-bottom", "border-left", "border-width", "border-style",
    "border-color", "border-radius",
];

function BaseEditor({value, onChange, onBlur, onEditorReady, disabled}:BaseEditorProps) {
    return (
        <CKEditor
            editor={ ClassicEditor }
            data={value ?? ""}
            disabled={disabled}
            config={ {
                licenseKey: 'GPL',
                plugins: [
                    Essentials, Paragraph, Autoformat, Heading,
                    Bold, Italic, Underline, Strikethrough, Subscript, Superscript, Code,
                    FontFamily, FontSize, FontColor, FontBackgroundColor, Highlight, RemoveFormat,
                    Alignment, Indent, IndentBlock, List, ListProperties, TodoList,
                    Link, AutoLink, Bookmark, BlockQuote, CodeBlock, HorizontalLine,
                    PageBreak, SpecialCharacters, SpecialCharactersEssentials,
                    Image, AutoImage, ImageInsertViaUrl, ImageToolbar, ImageCaption,
                    ImageStyle, ImageResize, ImageTextAlternative, LinkImage,
                    Table, TableToolbar, TableCaption, TableProperties, TableCellProperties,
                    TableColumnResize, TableLayout,
                    PasteFromOffice, GeneralHtmlSupport, SourceEditing, ShowBlocks,
                    FindAndReplace, SelectAll, Fullscreen, WordCount, ImageUpload, PendingActions
                ],
                translations:[translations],
                fontFamily: { supportAllValues: true },
                fontSize: {
                    options: [10, 12, 14, "default", 18, 20, 24, 32, 48],
                    supportAllValues: true,
                },
                htmlSupport: {
                    allow: [
                        {
                            name: /^(article|section|aside|header|footer|main|div|figure|figcaption)$/,
                            styles: [
                                ...textStyles,
                                ...blockStyles,
                                "display", "width", "min-width", "max-width", "height",
                                "min-height", "max-height", "float", "clear", "box-sizing",
                                "flex", "flex-direction", "flex-wrap", "flex-grow",
                                "flex-shrink", "flex-basis", "justify-content",
                                "align-items", "align-self", "gap", "row-gap", "column-gap",
                                "grid-template-columns", "grid-template-rows", "grid-column",
                                "grid-row",
                            ],
                        },
                        {
                            name: /^(p|h[1-6]|blockquote|ul|ol|li|address|dl|dt|dd)$/,
                            styles: [...textStyles, ...blockStyles],
                        },
                        {
                            name: /^(a|span|small|strong|b|em|i|u|s|sub|sup|mark)$/,
                            styles: textStyles,
                        },
                        {
                            name: "img",
                            styles: ["max-width", "vertical-align", "object-fit", "object-position"],
                        },
                    ],
                },
                toolbar: {
                    items: [
                        "undo", "redo", "findAndReplace", "selectAll", "|",
                        "heading", "fontFamily", "fontSize", "|",
                        "bold", "italic", "underline", "strikethrough", "subscript", "superscript", "code", "|",
                        "fontColor", "fontBackgroundColor", "highlight", "removeFormat", "|",
                        "alignment", "outdent", "indent", "bulletedList", "numberedList", "todoList", "|",
                        "link", "bookmark", "uploadImage", "insertImageViaUrl", "insertTable", "insertTableLayout", "|",
                        "blockQuote", "codeBlock", "horizontalLine", "pageBreak", "specialCharacters", "|",
                        "showBlocks", "sourceEditing", "fullscreen",
                    ],
                    shouldNotGroupWhenFull: false,
                },
                list: {
                    properties: {
                        styles: true,
                        startIndex: true,
                        reversed: true,
                    },
                },
                link: {
                    defaultProtocol: "https://",
                },
                image: {
                    toolbar: [
                        "toggleImageCaption", "imageTextAlternative", "linkImage", "|",
                        "imageStyle:inline", "imageStyle:block", "imageStyle:side", "|",
                        "resizeImage",
                    ],
                },
                table: {
                    contentToolbar: [
                        "tableColumn", "tableRow", "mergeTableCells", "|",
                        "tableProperties", "tableCellProperties", "toggleTableCaption",
                    ],
                    tableToolbar: [
                        "tableColumn", "tableRow", "mergeTableCells", "tableProperties",
                    ],
                },
            } }
            onChange={(_, editor) => onChange?.(editor.getData())}
            onBlur={onBlur}
            onReady={onEditorReady}
        />
    );
}

export default BaseEditor;
