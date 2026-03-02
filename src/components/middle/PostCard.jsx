//This is the actual post, in a line, that you would see, how may it look like. We had decided for 1) Title 2) 2*2 Images 3) Content 4) Likes and dislike (in the future) 5) Tags (non interactable)
import { useNavigate } from "react-router-dom";
import Button from "../Button";

function PostCard({post}) {
    const navigate = useNavigate();
    const imagesToShow = post.images.slice(0, 4);
    return (
        <div>
            <h2>{post.title}</h2>
            <div className="grid grid-cols-2 gap-2">
                {imagesToShow.map((img, index) => (
                    <div className="relative" key={index}>
                        <Button onClick={() => navigate(`/posts/${post._id}/images/${index + 1}`)}>
                        <img src={URL.createObjectURL(img)} alt={`Post Image ${index + 1}`} className="w-full h-auto object-cover" />
                        </Button>

                    </div>
                ))}
            </div>
            <p>{post.content}</p>
            <div>
                {post.tags.map((tag, index) => (
                    <span key={index} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
                        #{tag} 
                    </span>
                ))}
            </div>
        </div>
    )
}

export default PostCard;