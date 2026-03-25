"use client"
import { Input } from "@/components/ui/input"
import ProfilePhoto from "./shared/ProfiePhoto"
import { PostDialog } from "./PostDialog"
import { useState } from "react"

const PostInput = ({user}:{user:any}) =>{
    const [open,setOpen] = useState<boolean>(false);
    const inputHandler = () =>{
        setOpen(true);
    }
    return (
        <div className="bg-white p-4 m-2 md:m-0 border-gray-300 rounded-lg">
            <div className="flex items-center gap-3">
                <div className="bt-10"><ProfilePhoto src={user?.imageUrl}/></div>
                <Input onClick={inputHandler} type="text" placeholder="Start a post" className="rounded-full hover:bg-gray-100 h-12 cursor-pointer"/>
                <PostDialog setOpen={setOpen} open={open} src={user?.imageUrl}/>
            </div>
        </div>
    )
}
export default PostInput