import { Model } from 'mongoose';
import { Comment } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class CommentsService {
    private commentModel;
    constructor(commentModel: Model<Comment>);
    findByPost(postId: string): Promise<(import("mongoose").Document<unknown, {}, Comment, {}, {}> & Comment & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    create(postId: string, userId: string, dto: CreateCommentDto): Promise<import("mongoose").Document<unknown, {}, Comment, {}, {}> & Comment & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    remove(id: string, userId: string): Promise<import("mongodb").DeleteResult>;
}
