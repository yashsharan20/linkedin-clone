import { IPostDocument } from "@/models/post.model"
import Image from "next/image"

const PostContent = ({ post }: { post: IPostDocument }) => {
    return (
        <div className="my-3">
            <p className="my-3 px-4">{post?.description}</p>
            <div className="w-full">
                {
                    post?.imageUrl && (
                        <Image src={post?.imageUrl} alt="post" width={600} height={500} />
                    )
                }
            </div>
        </div>
    )
}
export default PostContent