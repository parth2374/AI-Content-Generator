import React, { useEffect, useRef } from 'react'
import '@toast-ui/editor/dist/toastui-editor.css';
import { Editor } from '@toast-ui/react-editor';
import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the toast styles

interface PROPS {
    aiOutput: string;
}

const OutputSection = ({ aiOutput }: PROPS) => {

    const editorRef: any = useRef();

    useEffect(() => {
        const editorInstance = editorRef.current.getInstance();
        editorInstance.setMarkdown(aiOutput);
    }, [aiOutput])

    return (
        <div className='bg-white shadow-xl border rounded-lg'>
            <ToastContainer />
            <div className='flex justify-between items-center p-5'>
                <h2 className='font-medium text-lg'>Your Result</h2>
                <Button
                    onClick={() => {
                        navigator.clipboard.writeText(aiOutput);
                        toast.success("Copied to clipboard")
                    }}
                    className='flex gap-2 shadow-xl'>
                        <Copy className='h-4 w-4' /> Copy
                    </Button>
            </div>
            <Editor
                ref={editorRef}
                initialValue="hello react editor world!"
                initialEditType="wysiwyg"
                height="600px"
                useCommandShortcut={true}
                // onChange={() => console.log(editorRef.current.getInstance().getMarkdown())}
            />
        </div>
    )
}

export default OutputSection
