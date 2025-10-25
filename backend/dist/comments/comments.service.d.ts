import { Model } from 'mongoose';
import { CommentDocument } from './comments.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { PostDocument } from '../posts/posts.schema';
export declare class CommentsService {
    private commentModel;
    private postModel;
    constructor(commentModel: Model<CommentDocument>, postModel: Model<PostDocument>);
    findByPost(postId: string): Promise<CommentDocument[]>;
    create(postId: string, userId: string, dto: CreateCommentDto): Promise<CommentDocument>;
    remove(commentId: string, userId: string): Promise<{
        message: string;
    }>;
}
