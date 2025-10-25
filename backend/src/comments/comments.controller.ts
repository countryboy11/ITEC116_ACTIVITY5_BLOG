import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  // 🟢 Get all comments for a specific post
  @Get(':postId')
  async findByPost(@Param('postId') postId: string) {
    return this.commentsService.findByPost(postId);
  }

  // 🟡 Create a comment (requires authentication)
  @UseGuards(JwtAuthGuard)
  @Post(':postId')
  async create(
    @Param('postId') postId: string,
    @Request() req,
    @Body() dto: CreateCommentDto,
  ) {
    // ✅ fixed parameter order
    return this.commentsService.create(req.user.userId, postId, dto);
  }

  // 🔴 Delete a comment (requires authentication)
  @UseGuards(JwtAuthGuard)
  @Delete(':commentId')
  async remove(@Param('commentId') commentId: string, @Request() req) {
    return this.commentsService.remove(commentId, req.user.userId);
  }
}
