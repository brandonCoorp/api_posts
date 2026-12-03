import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';

//DTOs
import { CreatePostDto } from '../dtos/requests/create-post.dto';
import { SearchPostsQueryDto } from '../dtos/requests/search-posts-query.dto';
import { PostResponseDto } from '../dtos/responses/post-response.dto';

//Services
import { PostService } from '../services/post.service';

//PIPES
import { UUIDValidationPipe } from '../../../common/pipes/uuid-validation.pipe';

@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  async create(@Body() input: CreatePostDto): Promise<PostResponseDto> {
    return this.postService.create(input);
  }

  @Get()
  async findAll(@Query() query: SearchPostsQueryDto): Promise<{ posts: PostResponseDto[] }> {
    return this.postService.findAll(query.search);
  }

  @Delete(':id')
  async delete(
    @Param('id', new UUIDValidationPipe('Post ID')) id: string,
  ): Promise<PostResponseDto> {
    return this.postService.delete(id);
  }
}
