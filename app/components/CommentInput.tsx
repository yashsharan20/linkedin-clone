"use client"
import { useUser } from "@clerk/nextjs"
import ProfilePhoto from "./shared/ProfiePhoto"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createCommentAction } from "@/lib/serveractions";

const CommentInput = ({postId}:{postId:any}) =>{
    const {user} = useUser();
    const commentActionHandler = async (formData:FormData) =>{
        try {
            if(!user) throw new Error('User not authenticated');
            await createCommentAction(postId,formData);
        } catch (error) {
            throw new Error('An error occured');
        }
    }
    return (
        <div>
           <form action={(formData)=>commentActionHandler(formData)}>
                <div className="flex items-center gap-2">
                    <ProfilePhoto src={user?.imageUrl!}/>
                    <Input type="text" name="inputText" placeholder="Add a comment" className="rounded-full"/>
                    <Button type="submit" className="rounded-full cursor-pointer" variant={'outline'}>Send</Button>
                </div>
           </form>
        </div>
    )
}
export default CommentInput