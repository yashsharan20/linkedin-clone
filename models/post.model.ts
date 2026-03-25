import mongoose, { Model, Types } from "mongoose";
import { IUser } from "./user.model";
export interface IPost {
  description: string,
  user: IUser,
  imageUrl?: string,
  likes?: string[],
  comments?: Types.ObjectId[]
}
export interface IPostDocument extends IPost, Document {
  _id: Types.ObjectId,
  createdAt: Date,
  updatedAt: Date
}
const postSchema = new mongoose.Schema<IPostDocument>({
  description: {
    type: String,
    required: true
  },
  user: {
    userId: {
      type: String,
      required: true
    },
    profilePhoto: {
      type: String,
      required: true
    },
    firstName: {
      type: String,
      required: true
    },
    lastName: {
      type: String,
      required: true
    },
    likes: {
      type: [String]
    },
    comments: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Comment'
    }
  },
  imageUrl:{
    type:String,
    default:""
  },
  likes: {
    type: [String]
  },
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }]
}, { timestamps: true });
export const Post: Model<IPostDocument> = mongoose.models?.Post || mongoose.model<IPostDocument>("Post", postSchema);