import { Model } from 'mongoose';
import { PostDocument } from './posts.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsService {
    private postModel;
    constructor(postModel: Model<PostDocument>);
    findAll(): Promise<PostDocument[]>;
    findOne(id: string): Promise<PostDocument>;
    create(userId: string, dto: CreatePostDto): Promise<PostDocument>;
    update(id: string, userId: string, dto: UpdatePostDto): Promise<PostDocument>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
}
