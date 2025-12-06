import {Editor} from '@tinymce/tinymce-react'
import {Controller} from 'react-hook-form'

function RTE({name = "content", control, label, defaultValue = "Start Typing!"}) {
    return (
        <div className='w-full'>
            <label className='inline-block mb-1 pl-1'>{label}</label>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render= {({field: {onChange}}) => (
                    <Editor
                    initialValue={defaultValue}
                    init={{
                        initialValue: defaultValue,
                        height: 500,
                        menubar: true,
                        plugins: [
                            "image",
                            "advlist",
                            "autolink",
                            "lists",
                            "link",
                            "image",
                            "charmap",
                            "preview",
                            "anchor",
                            "searchreplace",
                            "visualblocks",
                            "code",
                            "fullscreen",
                            "insertdatetime",
                            "media",
                            "table",
                            "code",
                            "help",
                            "wordcount",
                            "anchor",
                        ],
                        toolbar:
                        "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
                        content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
                    }}
                    onEditorChange={(content, editor) => {
                        const text = editor.getContent({format: 'text'});
                        const wordcount = text.trim().split(/\s+/).length;
                        if (wordcount > 1000) {
                            editor.undoManager.undo();
                            alert("You have exceeded the 1000 word limit!");
                        }
                        onChange(content);
                    }}
                    //onChange is used to update the form state whenever the content of the editor changes. 
                    />
                )}
            ></Controller>

        </div>  
    )
}
export default RTE;