"use client"
import Image from "next/image"
import logo from "../../public/logo.png"
import SearchInput from "./SearchInput"
import NavItems from "./NavItems"
import { SignInButton, UserButton, useUser } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
const Navbar = () => {
    const { isSignedIn,isLoaded } = useUser();
    if(!isLoaded){
        return null;
    }
    return (
        <div className="fixed w-full shadow-sm bg-white z-50">
            <div className="flex items-center max-w-6xl justify-between h-14 mx-auto px-3">
                <div className="flex items-center gap-2">
                    <div>
                        <Image src={logo} alt={'logo'} height={10} width={35} />
                    </div>
                    <div className="md:block hidden">
                        <SearchInput />
                    </div>
                </div>
                <div className="flex items-center gap-5">
                    <div className="md:block hidden">
                        <NavItems />
                    </div>
                    <div>
                        {
                            isSignedIn ? (
                                <UserButton />
                            ) : (
                                <SignInButton >
                                    <Button variant={'secondary'} className="cursor-pointer">Sign in</Button>
                                </SignInButton >
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Navbar