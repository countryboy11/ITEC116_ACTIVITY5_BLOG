import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class CommentsController {
    private commentsService;
    constructor(commentsService: CommentsService);
    getComments(postId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/comment.schema").Comment, {}, {}> & import("./schemas/comment.schema").Comment & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    addComment(postId: string, dto: CreateCommentDto, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/comment.schema").Comment, {}, {}> & import("./schemas/comment.schema").Comment & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    deleteComment(id: string, req: any): Promise<import("mongodb").DeleteResult>;
}
