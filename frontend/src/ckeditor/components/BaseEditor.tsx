import { CKEditor } from '@ckeditor/ckeditor5-react';
import { 
    ClassicEditor,
    Essentials, Paragraph, 
    Bold, 
    Italic,
    GeneralHtmlSupport,
} from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';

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
                    Essentials, 
                    Paragraph, 
                    Bold, 
                    Italic,
                    GeneralHtmlSupport,
                ],
                htmlSupport:{
                    allow:[
                        {
                            name:/.*/,
                            attributes: true,
                            classes: true,
                            styles: true
                        }
                    ]
                },
                toolbar: [ 'undo', 'redo', '|', 'bold', 'italic', '|',],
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
