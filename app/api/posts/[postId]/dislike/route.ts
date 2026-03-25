import connectDB from "@/lib/db";
import { Post } from "@/models/post.model";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (
  req: NextRequest,
  context: { params: Promise<{ postId: string }> }
) => {
  try {
    await connectDB();

    const { postId } = await context.params;

    const { userId } = await req.json();

    const post = await Post.findById(postId);

    if (!post) {
      return NextResponse.json({ error: "Post not found" });
    }

    await Post.findByIdAndUpdate(postId, {
      $pull: { likes: userId },
    });

    return NextResponse.json({
      message: "Post disliked successfully",
    });

  } catch (error: any) {
    return NextResponse.json({ error: "An error occurred" });
  }
};