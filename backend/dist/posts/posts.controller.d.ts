import { Request } from 'express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
interface AuthenticatedRequest extends Request {
    user: {
        userId: string;
    };
}
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    findAll(): Promise<import("./posts.schema").PostDocument[]>;
    findOne(id: string): Promise<import("./posts.schema").PostDocument>;
    create(req: AuthenticatedRequest, dto: CreatePostDto): Promise<import("./posts.schema").PostDocument>;
    update(id: string, req: AuthenticatedRequest, dto: UpdatePostDto): Promise<import("./posts.schema").PostDocument>;
    remove(id: string, req: AuthenticatedRequest): Promise<{
        message: string;
    }>;
}
export {};
