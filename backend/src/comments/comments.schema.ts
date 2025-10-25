import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../users/schemas/users.schema';
import { Post } from '../posts/posts.schema';

@Schema({ timestamps: true })
export class Comment {
  // FIX 1: Renamed 'post' to 'postId' for clarity and consistency with service logic
  @Prop({ type: Types.ObjectId, ref: 'Post', required: true })
  postId: Types.ObjectId | Post;

  // FIX 2: Renamed 'author' to 'userId' (or authorId) to match Mongoose convention
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId | User;

  @Prop({ required: true, trim: true })
  content: string;
}

// ✅ Define the document type for dependency injection
export type CommentDocument = Comment & Document;

// ✅ Create schema from the class
export const CommentSchema = SchemaFactory.createForClass(Comment);