import { IPostDocument } from "@/models/post.model"
import Post from "./Post"

const Posts = ({posts}:{posts:IPostDocument[]}) =>{
    return (
        <div>
           {
            posts?.map((post,index)=>{
                return (
                     <Post key={index} post={post}/> 
                )
            })
           }
        </div>
    )
}
export default Posts