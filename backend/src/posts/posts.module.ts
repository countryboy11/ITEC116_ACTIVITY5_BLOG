import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostSchema } from './posts.schema';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    // ✅ Register Post schema correctly
    MongooseModule.forFeature([{ name: Post.name, schema: PostSchema }]),

    // ✅ Import related modules for user + auth dependencies
    AuthModule,
    UsersModule,
  ],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [PostsService], // ✅ Exported if needed by other modules
})
export class PostsModule {}
