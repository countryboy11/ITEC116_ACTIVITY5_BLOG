import { Model } from 'mongoose';
import { Post } from './schemas/post.schema';
export declare class PostsService {
    private postModel;
    constructor(postModel: Model<Post>);
    create(data: {
        title: string;
        content: string;
        author: string;
    }): Promise<import("mongoose").Document<unknown, {}, Post, {}, {}> & Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(page?: number, limit?: number): Promise<{
        items: (import("mongoose").Document<unknown, {}, Post, {}, {}> & Post & Required<{
            _id: unknown;
        }> & {
            __v: number;
        })[];
        total: number;
    }>;
    findById(id: string): Promise<Post>;
    update(id: string, userId: string, data: Partial<Post>): Promise<import("mongoose").Document<unknown, {}, Post, {}, {}> & Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
}
