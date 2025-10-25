import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req, // Note: You should use @Req() for the request object, not @Request()
} from '@nestjs/common';
import { Request } from 'express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// Define the custom Request interface outside the class
interface AuthenticatedRequest extends Request {
  user: { userId: string };
}

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  // 🟩 GET all posts
  @Get()
  async findAll() {
    return this.postsService.findAll();
  }

  // 🟩 GET single post by ID
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  // 🟦 CREATE a new post (requires JWT)
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req: AuthenticatedRequest, @Body() dto: CreatePostDto) {
    // Access userId directly from the typed request object
    return this.postsService.create(req.user.userId, dto);
  }

  // 🟨 UPDATE post (only by the post owner)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdatePostDto,
  ) {
    // Access userId directly from the typed request object
    return this.postsService.update(id, req.user.userId, dto);
  }

  // 🟥 DELETE post (only by the post owner)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    // Access userId directly from the typed request object
    return this.postsService.remove(id, req.user.userId);
  }
}