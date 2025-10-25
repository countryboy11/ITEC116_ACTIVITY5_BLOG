import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    findByPost(postId: string): Promise<import("./comments.schema").CommentDocument[]>;
    create(postId: string, req: any, dto: CreateCommentDto): Promise<import("./comments.schema").CommentDocument>;
    remove(commentId: string, req: any): Promise<{
        message: string;
    }>;
}
