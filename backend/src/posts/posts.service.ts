import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Post, PostDocument } from './posts.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  async findAll(): Promise<PostDocument[]> {
    return this.postModel.find().populate('author', 'username email').exec();
  }

  async findOne(id: string): Promise<PostDocument> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid post ID format.');
    }

    const post = await this.postModel.findById(id).populate('author', 'username email').exec();
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async create(userId: string, dto: CreatePostDto): Promise<PostDocument> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID format.');
    }

    const author = new Types.ObjectId(userId);
    const post = new this.postModel({ ...dto, author });
    return post.save();
  }

  async update(id: string, userId: string, dto: UpdatePostDto): Promise<PostDocument> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid post ID format.');
    }

    const post = await this.postModel.findById(id);
    if (!post) throw new NotFoundException('Post not found');

    if (post.author.toString() !== userId) {
      throw new ForbiddenException('You can only edit your own posts');
    }

    Object.assign(post, dto);
    return post.save();
  }

  async remove(id: string, userId: string): Promise<{ message: string }> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid post ID format.');
    }

    const post = await this.postModel.findOneAndDelete({
      _id: id,
      author: userId,
    }).exec();

    if (!post) {
      const exists = await this.postModel.findById(id);
      if (!exists) throw new NotFoundException('Post not found');
      throw new ForbiddenException('You can only delete your own posts');
    }

    return { message: 'Post deleted successfully' };
  }
}
