import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
export declare class PostsController {
    private postsService;
    constructor(postsService: PostsService);
    list(page?: number, limit?: number): Promise<{
        items: (import("mongoose").Document<unknown, {}, import("./schemas/post.schema").Post, {}, {}> & import("./schemas/post.schema").Post & Required<{
            _id: unknown;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    create(dto: CreatePostDto, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/post.schema").Post, {}, {}> & import("./schemas/post.schema").Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    get(id: string): Promise<import("./schemas/post.schema").Post>;
    update(id: string, req: any, body: Partial<CreatePostDto>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/post.schema").Post, {}, {}> & import("./schemas/post.schema").Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    remove(id: string, req: any): Promise<{
        message: string;
    }>;
}
