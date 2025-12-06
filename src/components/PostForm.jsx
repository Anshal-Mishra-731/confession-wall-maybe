import {useForm} from "react-hook-form";
import {Button, Input, RTE} from "./index.jsx";
import servicePost from "../interaction/service-post.js";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function postForm({post}){
    //watch is used to monitor the changes in the form fields, setValue is used to programmatically set the value of a form field, control is used for controlled components like RTE, getValues is used to retrieve the current values of the form fields.
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post ? post.title : '',
            content: post ? post.content : '',
            images: post ? post.images : [],
            tags: post ? post.tags : []
        }
    });
    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    //ab do cases banenge, ya toh post hai (toh update karna hai) ya post nahi hai (toh naya post create karna hai)

    const submit = async (data) => {
        if (data.images.length > 6){
            alert("You can upload a maximum of 6 images.");
            return;
        }
        if (post){
            servicePost.updatePost(post._id, data.content, data.title, data.images, data.tags)
            .then((res) => {
                navigate(`/posts/${post._id}`);
            })
            .catch((err) => {
                console.error("Error updating post:", err);
            });
        } else {
            servicePost.createPost(data.content, data.title, data.images, data.tags)
            .then((res) => {
                navigate(`/posts/${res._id}`);
            })
            .catch((err) => {
                console.error("Error creating post:", err);
            });
        }
    }

    handleRemoveImage = async (img) => {
        if(img._id){
            try {
                await servicePost.deleteImage(post._id, img._id);
                const updatedImages = getValues('images').filter((image) => image._id !== img._id);
                setValue('images', updatedImages);
            } catch (error) {
                console.error("Error deleting image from the backend:", error);
            }
        }
        else{
            const updatedImages = getValues('images').filter((image) => image !== img);
            setValue('images', updatedImages);
        }
    }

    handleImageLimit = (e) => {
        const currentImages = getValues('images'); 
        if (currentImages.length + e.target.files.length > 6) {
            alert("You can upload a maximum of 6 images.");
            return;
        }
    }

    return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
        <div className="w-3/5 px-2">
            <Input
                label="Title :"
                placeholder="Title"
                className="mb-4"
                {...register("title", { required: true })}
            />

            <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
        </div>
        <div className="w-2/5 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    onChange={(e) => {
                        handleImageLimit(e);
                        const files = Array.from(e.target.files);
                        const updated = [...getValues("images"), ...files];
                        setValue("images", updated);
                    }}
                    
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
        </div>
    </form>
    );


}