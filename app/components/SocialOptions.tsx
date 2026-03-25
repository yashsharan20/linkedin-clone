import { Button } from "@/components/ui/button"
import { IPostDocument } from "@/models/post.model";
import { useUser } from "@clerk/nextjs";
import { MessageCircleMore, Repeat, Send, ThumbsUp } from "lucide-react"
import { useEffect, useState } from "react"
import CommentInput from "./CommentInput";
import Comments from "./Comments";

const SocialOptions = ({ post }: { post: IPostDocument }) => {
    const { user } = useUser();
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(post.likes);
    const [commentOpen, setCommentOpen] = useState(false);

    useEffect(() => {
        if (user && post.likes) {
            setLiked(post.likes.includes(user.id));
        }
    }, [user, post.likes]);
    const likeOrDislikeHandler = async () => {
        if (!user) throw new Error("User not authenticated");

        const tempLiked = liked;
        const tempLikes = likes;

        const newLiked = !liked;

        const dislike = likes?.filter((userId: string) => userId !== user.id);
        const like = [...(likes ?? []), user.id];

        const newLikeArray = newLiked ? like : dislike;

        setLiked(newLiked);
        setLikes(newLikeArray);

        const res = await fetch(`/api/posts/${post._id}/${newLiked ? "like" : "dislike"}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ userId: user.id })
        });

        if (!res.ok) {
            setLiked(tempLiked);
            setLikes(tempLikes);
            throw new Error("Failed to like or dislike");
        }

        const fetchAllLikes = await fetch(`/api/posts/${post._id}/like`);

        if (!fetchAllLikes.ok) {
            setLikes(tempLikes);
            throw new Error("Failed to fetch likes");
        }

        const likeData = await fetchAllLikes.json();
        setLikes(likeData);
    };

    return (
        <div>
            <div className="text-sm mx-2 p-2 flex items-center justify-between border-b border-gray-300">
                {likes && likes.length > 0 && (
                    <p className="text-xs text-gray-500 hover:text-blue-500 hover:underline">
                        {likes.length}
                    </p>
                )}
               {post.comments && post.comments.length > 0 && (
                <p onClick={()=>setCommentOpen(!commentOpen)} className="text-xs cursor-pointer text-gray-500 hover:text-blue-500 hover:underline">
                    {post.comments.length} message
                </p>
                )}
            </div>

            <div className="flex items-center m-1 justify-between">
                <Button
                    onClick={likeOrDislikeHandler}
                    className="cursor-pointer flex items-center gap-1 rounded-lg text-gray-600 hover:text-black"
                    variant={"ghost"}
                >
                    <ThumbsUp className={`${liked ? "fill-[#378FE9] text-[#378FE9]" : ""}`} />
                    <p className={`${liked ? "text-[#378FE9]" : ""}`}>Like</p>
                </Button>

                <Button onClick={()=>setCommentOpen(!commentOpen)}
                    className="cursor-pointer flex items-center gap-1 rounded-lg text-gray-600 hover:text-black"
                    variant={"ghost"}
                >
                    <MessageCircleMore />
                    <p>Message</p>
                </Button>

                <Button
                    className="cursor-pointer flex items-center gap-1 rounded-lg text-gray-600 hover:text-black"
                    variant={"ghost"}
                >
                    <Repeat />
                    <p>Repost</p>
                </Button>

                <Button
                    className="cursor-pointer flex items-center gap-1 rounded-lg text-gray-600 hover:text-black"
                    variant={"ghost"}
                >
                    <Send />
                    <p>Send</p>
                </Button>
            </div>

            {commentOpen && (
                <div className="p-4">
                    <CommentInput postId={post._id}/>
                    <Comments post={post} />
                </div>
            )}
        </div>
    );
};

export default SocialOptions;