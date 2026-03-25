"use client"
import { useUser } from "@clerk/nextjs"
import ProfilePhoto from "./shared/ProfiePhoto"
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SocialOptions from "./SocialOptions";
import PostContent from "./PostContent";
import { IPostDocument } from "@/models/post.model";
import ReactTimeago from "react-timeago"
import { deletePostAction } from "@/lib/serveractions";

const Post = ({ post }: { post: IPostDocument }) => {
    const { user } = useUser();
    const loggedInUser = user?.id === post?.user?.userId;
    return (
        <div className="bg-white my-2 mx-2 md:mx-0 rounded-lg border-gray-300 border">
            <div className="flex gap-2 p-4">
                <ProfilePhoto src={post?.user?.profilePhoto!} />
                <div className="flex items-center justify-between w-full">
                    <div>
                        <h1 className="text-sm font-bold">{post?.user?.firstName} {post?.user?.lastName}<Badge variant={'secondary'} className="ml-2">You</Badge></h1>
                        <p className="text-xs text-gray-500">@{user ? user?.username : 'username'}</p>
                        <p className="text-xs text-gray-500">
                            <ReactTimeago date={new Date(post.createdAt)} />
                        </p>
                    </div>
                </div>
                {
                    loggedInUser && (
                        <Button onClick={() => {
                            const res = deletePostAction(post?._id.toString())
                        }} className="rounded-full cursor-pointer" size={'icon'} variant={'outline'}>
                            <Trash2 />
                        </Button>
                    )
                }
            </div>
            <PostContent post={post} />
            <SocialOptions post={post} />
        </div>
    )
}
export default Post