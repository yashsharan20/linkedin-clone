import Image from "next/image"
import bannerImage from "../../public/banner.webp"
import ProfilePhoto from "./shared/ProfiePhoto"
import { getAllPosts } from "@/lib/serveractions"
const Sidebar = async ({ user }: { user: any }) => {
    const posts = await getAllPosts();
    return (
        <div className="hidden md:block w-[20%] h-fit border border-gray-300 bg-white rounded-lg">
            <div className="flex position-relative flex-col items-center">
                <div className="w-full h-16 overflow-hidden">
                    {
                        user && (
                            <Image src={bannerImage} className="w-full h-full rounded-t" alt={'banner'} width={200} height={200} />
                        )
                    }
                </div>
                <div className="my-1 absolute top-30">
                    <ProfilePhoto src={user ? user?.imageUrl : bannerImage} />
                </div>
                <div className="border-b my-1 border-b-gray-300">
                    <div className="p-2 mt-5 text-center">
                        <h1 className="font-bold cursor-pointer">{user ? `${user?.firstName} ${user?.lastName}` : "Yash Sharan"}</h1>
                        <p className="text-xs ">@{user ? `${user?.username}` : 'username'}</p>
                    </div>
                </div>

            </div>
            <div className="text-xs">
                <div className="w-full flex justify-between items-center px-3 py-2 hover:bg-gray-200 cursor-pointer">
                    <p>Post Impression</p>
                    <p className="text-blue-500 font-bold">88</p>
                </div>
                 <div className="w-full flex justify-between items-center px-3 py-2 hover:bg-gray-200 cursor-pointer">
                    <p>Posts</p>
                    <p className="text-blue-500 font-bold">{posts.length}</p>
                </div>
            </div>
        </div>
    )
}
export default Sidebar