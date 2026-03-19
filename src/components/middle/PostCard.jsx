import { useSelector } from "react-redux";
import servicePost from "../../interaction/service-post";
import Button from "../Button.jsx";
import { useNavigate } from "react-router-dom";

function PostCard({ post }) {
    const navigate = useNavigate();
    const authState = useSelector((state) => state.auth.isAuthenticated);
    const authUserData = useSelector((state) => state.auth.userData);

    const isAuthor = authState && post?.author?._id === authUserData?._id;

    const deletePost = () => {
        if (window.confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
            servicePost.deletePost(post._id)
            .then(() => {
                alert("Post deleted successfully.");
            })
            .catch((err) => {
                console.error("Error deleting post:", err);
            });
        }
    }

    return (
        <div className="flex gap-3 text-white">

            {/* Avatar Space (20%) */}
            <div className="w-[20%] flex justify-center">
                <div className="w-12 h-12 rounded-full bg-zinc-700"></div>
            </div>


            {/* Post Content (80%) */}
            <div className="w-[80%]">

                {/* Username */}
                <div className="flex justify-between items-center mb-1">
                    <h3 className="font-semibold text-sm">
                        {post?.author?.account?.username}
                    </h3>

                    {isAuthor && (
                        <><Button
                            onClick={() => navigate(`/posts/${post._id}/edit`)}
                            className="text-blue-400 hover:underline"
                        >
                            Edit
                        </Button>
                        
                        <Button
                            onClick={deletePost}
                            className="text-red-500 text-xs hover:underline"
                        >
                                Delete
                        </Button></>
                    )}
                </div>


                {/* Post Text */}
                {post?.content && (
                    <p className="text-sm text-zinc-200 whitespace-pre-line mb-3">
                        {post.content}
                    </p>
                )}


                {/* Image Grid */}
                {post?.images?.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden mb-3">

                        {post.images.map((img, index) => (
                            <img
                                key={index}
                                src={img.url}
                                alt="post"
                                className="object-cover w-full h-48 cursor-pointer hover:opacity-90"
                                onClick={() => window.open(img.url, "_blank")}
                            />
                        ))}

                    </div>
                )}


                {/* Tags */}
                {post?.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">

                        {post.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="text-blue-400 text-sm hover:underline cursor-pointer"
                            >
                                #{tag}
                            </span>
                        ))}

                    </div>
                )}

            </div>
        </div>
    )
}

export default PostCard;