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
    TableProperties, TableToolbar, TodoList, Underline, WordCount,
    
} from "ckeditor5";
import translations from "ckeditor5/translations/es.js";
import 'ckeditor5/ckeditor5.css';
import '@/ckeditor/styles/ckeditor.css'

type BaseEditorProps = {
    value?: string;
    onChange?: (html: string) => void;
    onBlur?: () => void;
    onEditorReady?: (editor:ClassicEditor)=>void
}

function BaseEditor({value, onChange, onBlur, onEditorReady}:BaseEditorProps) {
    return (
        <CKEditor
            editor={ ClassicEditor }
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
                    FindAndReplace, SelectAll, Fullscreen, WordCount,
                ],
                translations:[translations],
                htmlSupport: {
                    allow: [
                        {
                            name: /^(article|section|aside|header|footer|main|div|figure|figcaption)$/,
                            styles: [
                                "display", "width", "max-width", "float", "clear",
                                "margin", "margin-left", "margin-right", "padding",
                                "background-color", "text-align",
                                "flex-direction", "flex-wrap", "flex-basis",
                                "justify-content", "align-items", "gap",
                                "grid-template-columns", "grid-column",
                            ],
                        },
                        {
                            name: /^(p|span|h[1-6]|blockquote|li)$/,
                            styles: [
                                "line-height", "letter-spacing", "word-spacing", "white-space",
                                "text-indent", "margin-top", "margin-bottom",
                            ],
                        },
                        {
                            name: /^(address|small|dl|dt|dd)$/,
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
                        "link", "bookmark", "insertImageViaUrl", "insertTable", "insertTableLayout", "|",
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
                root: {
                    initialData: value
                },
            } }
            onChange={(e, editor)=>onChange?.(editor.getData())}
            onBlur={onBlur}
            onReady={(editor) => {
                editor.editing.view.document.on( 'paste', ( evt, data ) => {
                    const plainText = data.dataTransfer.getData( 'text/plain' );
                    const htmlText = data.dataTransfer.getData( 'text/html' );
                    const files = data.dataTransfer.files;
                    // console.log(files, '-----------------------------------------')
                    // console.log(htmlText)
                }, { priority: 'high' } );
                
                onEditorReady?.(editor)
            }}
        />
    );
}

export default BaseEditor;
