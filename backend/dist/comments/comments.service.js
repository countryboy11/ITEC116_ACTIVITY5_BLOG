"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const comments_schema_1 = require("./comments.schema");
const posts_schema_1 = require("../posts/posts.schema");
let CommentsService = class CommentsService {
    constructor(commentModel, postModel) {
        this.commentModel = commentModel;
        this.postModel = postModel;
    }
    async findByPost(postId) {
        if (!mongoose_2.Types.ObjectId.isValid(postId)) {
            throw new common_1.BadRequestException('Invalid post ID format');
        }
        const comments = await this.commentModel
            .find({ postId: postId })
            .populate('userId', 'username')
            .sort({ createdAt: -1 })
            .exec();
        return comments;
    }
    async create(postId, userId, dto) {
        if (!mongoose_2.Types.ObjectId.isValid(postId) || !mongoose_2.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid ID format');
        }
        const post = await this.postModel.findById(postId);
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        const comment = new this.commentModel({
            content: dto.content,
            userId: new mongoose_2.Types.ObjectId(userId),
            postId: new mongoose_2.Types.ObjectId(postId),
        });
        return comment.save();
    }
    async remove(commentId, userId) {
        if (!mongoose_2.Types.ObjectId.isValid(commentId) || !mongoose_2.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid ID format');
        }
        const result = await this.commentModel.findOneAndDelete({
            _id: commentId,
            userId: userId,
        });
        if (!result) {
            const commentExists = await this.commentModel.findById(commentId);
            if (!commentExists)
                throw new common_1.NotFoundException('Comment not found');
            throw new common_1.ForbiddenException('You can only delete your own comments');
        }
        return { message: 'Comment deleted successfully' };
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(comments_schema_1.Comment.name)),
    __param(1, (0, mongoose_1.InjectModel)(posts_schema_1.Post.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], CommentsService);
//# sourceMappingURL=comments.service.js.map