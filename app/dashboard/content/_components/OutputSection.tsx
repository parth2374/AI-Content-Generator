import './Scrollbar.css'
import React, { useEffect, useState } from 'react';
import { Editor, EditorState, ContentState } from 'draft-js';
import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the toast styles
import 'draft-js/dist/Draft.css'; // Import Draft.js styles

interface PROPS {
    aiOutput: string;
}

const OutputSection = ({ aiOutput }: PROPS) => {
    const [editorState, setEditorState] = useState(
        EditorState.createWithContent(ContentState.createFromText(aiOutput))
    );

    useEffect(() => {
        const contentState = ContentState.createFromText(aiOutput);
        setEditorState(EditorState.createWithContent(contentState));
    }, [aiOutput]);

    return (
        <div className='bg-white shadow-xl border rounded-lg'>
            <ToastContainer />
            <div className='flex justify-between items-center p-5'>
                <h2 className='font-medium text-lg'>Your Result</h2>
                <Button
                    onClick={() => {
                        navigator.clipboard.writeText(aiOutput);
                        toast.success("Copied to clipboard");
                    }}
                    className='flex gap-2 shadow-xl'>
                    <Copy className='h-4 w-4' /> Copy
                </Button>
            </div>
            <div
                style={{
                    height: '600px',
                    border: 'none', // Remove the border to prevent white line
                    padding: '10px',
                    overflow: 'auto', // Enable scrolling
                    boxSizing: 'border-box',
                }}
                className="custom-scrollbar" // Add a custom class for styling
            >
                <Editor
                    editorState={editorState}
                    onEditorStateChange={setEditorState}
                    readOnly={true} // Make the editor read-only
                    placeholder="This is where your generated result appears."
                />
            </div>
        </div>
    );
}

export default OutputSection;
