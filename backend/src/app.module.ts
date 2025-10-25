import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

// Feature modules
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [
    // Load environment variables globally from .env file
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env', // explicitly specify if needed
    }),

    // Connect to MongoDB (with fallback if env is missing)
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/blogdb'),

    // Import feature modules
    UsersModule,
    AuthModule,
    PostsModule,
    CommentsModule,
  ],
})
export class AppModule {}
