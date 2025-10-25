// src/comments/comments.service.ts
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Comment, CommentDocument } from './comments.schema'; // Import CommentDocument
import { CreateCommentDto } from './dto/create-comment.dto';
import { Post, PostDocument } from '../posts/posts.schema'; // Import PostDocument

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>, // Use CommentDocument
    @InjectModel(Post.name) private postModel: Model<PostDocument>, // Use PostDocument
  ) {}

  // 🟢 Get all comments for a post
  async findByPost(postId: string): Promise<CommentDocument[]> { // Use CommentDocument in return type
    if (!Types.ObjectId.isValid(postId)) {
      throw new BadRequestException('Invalid post ID format');
    }

    const comments = await this.commentModel
      // FIX 1: Use 'postId' to match the schema field name
      .find({ postId: postId }) 
      // FIX 2: Use 'userId' to match the schema field name
      // FIX 3: Changed 'username _id' to just 'username' as we already have _id
      .populate('userId', 'username') 
      .sort({ createdAt: -1 })
      .exec();

    return comments;
  }

  // 🟡 Create a new comment
  async create(postId: string, userId: string, dto: CreateCommentDto): Promise<CommentDocument> { // Use CommentDocument in return type
    if (!Types.ObjectId.isValid(postId) || !Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid ID format');
    }

    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    const comment = new this.commentModel({
      content: dto.content,
      // FIX 4: Use 'userId' to match the schema field name
      userId: new Types.ObjectId(userId), 
      // FIX 5: Use 'postId' to match the schema field name
      postId: new Types.ObjectId(postId), 
    });

    return comment.save();
  }

  // 🔴 Delete a comment (only the author can delete)
  async remove(commentId: string, userId: string): Promise<{ message: string }> {
    if (!Types.ObjectId.isValid(commentId) || !Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid ID format');
    }

    // Use findOneAndDelete for a cleaner, atomic operation
    const result = await this.commentModel.findOneAndDelete({
      _id: commentId,
      // FIX 6: Use 'userId' in the deletion query
      userId: userId, 
    });

    if (!result) {
      // If it failed, check if the comment exists (404) or if ownership failed (403)
      const commentExists = await this.commentModel.findById(commentId);
      if (!commentExists) throw new NotFoundException('Comment not found');
      
      // If it exists but wasn't deleted by the atomic query, it means the user ID didn't match.
      throw new ForbiddenException('You can only delete your own comments');
    }

    // FIX 7: Removed the redundant findById and manual deleteOne
    return { message: 'Comment deleted successfully' };
  }
}