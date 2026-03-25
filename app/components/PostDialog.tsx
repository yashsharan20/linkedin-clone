import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import ProfilePhoto from "./shared/ProfiePhoto"
import { Textarea } from "@/components/ui/textarea"

import { useRef, useState } from "react"
import { readFileAsDataUrl } from "@/lib/utils"
import Image from "next/image"
import { Images } from "lucide-react"
import { createPostAction } from "@/lib/serveractions"
import { toast } from "sonner"
export function PostDialog({ setOpen, open, src }: { setOpen: any, open: boolean, src: string }) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<string>("");
    const [inputText, setInputText] = useState<string>("");

    const changeHandler = (e: any) => {
        setInputText(e.target.value);
    }

    const fileChangeHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const dataUrl = await readFileAsDataUrl(file);
            setSelectedFile(dataUrl);
        }
    }

    const postActionHandler = async (formData: FormData) => {
        const inputText = formData.get('inputText') as string;
        try {
            await createPostAction(inputText, selectedFile);
        } catch (error) {
            console.log('error occured', error);
        }
        setInputText("");
        setOpen(false);
    }

    return (
        <Dialog open={open}>

            <DialogContent onInteractOutside={() => setOpen(false)} className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle className="flex gap-2">
                        <ProfilePhoto src={src} />
                        <div>
                            <h1>Sigma Rules</h1>
                            <p className="text-xs">Post to anyone</p>
                        </div>
                    </DialogTitle>
                </DialogHeader>
                <form action={(formData) => {
                    const promise = postActionHandler(formData)
                    toast.promise(promise,{
                        loading:'Creating post...',
                        success:'Post created',
                        error:'Failed to create post'
                    })
                }}>
                    <div className="flex flex-col">
                        <Textarea value={inputText} onChange={changeHandler} id="name" name="inputText" className="border-none text-lg focus-visible:ring-0" placeholder="Type your message here." />
                        <div className="my-1">
                            {
                                selectedFile && (
                                    <Image src={selectedFile} alt="previewimage" width={400} height={400} />
                                )
                            }
                        </div>
                    </div>
                    <DialogFooter>
                        <div className="flex items-center mt-3 gap-4">
                            <Input ref={inputRef} onChange={fileChangeHandler} type="file" name="image" className="hidden" accept="image/*" />
                        </div>
                        <Button type="submit" className="cursor-pointer">Post</Button>
                    </DialogFooter>
                </form>

                <Button onClick={() => inputRef?.current?.click()} variant={"ghost"}>
                    <Images className="text-blue-500" />
                    <p>Media</p>
                </Button>
            </DialogContent>
        </Dialog>
    )
}
