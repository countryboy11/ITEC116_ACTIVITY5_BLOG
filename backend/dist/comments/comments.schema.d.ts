import { Document, Types } from 'mongoose';
import { User } from '../users/schemas/users.schema';
import { Post } from '../posts/posts.schema';
export declare class Comment {
    postId: Types.ObjectId | Post;
    userId: Types.ObjectId | User;
    content: string;
}
export type CommentDocument = Comment & Document;
export declare const CommentSchema: import("mongoose").Schema<Comment, import("mongoose").Model<Comment, any, any, any, Document<unknown, any, Comment, any, {}> & Comment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Comment, Document<unknown, {}, import("mongoose").FlatRecord<Comment>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Comment> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
