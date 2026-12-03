import { HttpStatus, Injectable } from '@nestjs/common';

//DTOs
import { CreatePostDto } from '../dtos/requests/create-post.dto';
import { PostResponseDto } from '../dtos/responses/post-response.dto';

//Mappers
import { PostMapper } from '../mappers/post.map';

//Repositories
import { PostRepository } from '../repositories/post.repository';

//ENUMS
import { ApiErrorCode } from '../../../shared/enums/api-error.enum';

//ERRORS
import { AppException } from '../../../common/exceptions/custom-api-response.exception';

//UTILS
import { generateUUID } from '../../../common/utils/uuid.util';

@Injectable()
export class PostService {
  constructor(private readonly postRepository: PostRepository) {}

  async create(input: CreatePostDto): Promise<PostResponseDto> {
    const start = Date.now();

    console.log('[INFO]', `[PostService] [create] BEGIN >> name=${input.name}`);

    try {
      const post = await this.postRepository.create({
        id: generateUUID(),
        name: input.name,
        description: input.description,
      });

      console.log(
        '[INFO]',
        `[PostService] [create] END | id=${post.id} | duration=${Date.now() - start}ms`,
      );

      return PostMapper.toResponse(post);
    } catch (error) {
      const duration = Date.now() - start;
      const err = error as Error;

      console.error(
        '[ERROR]',
        `[PostService] [create] ERROR | duration=${duration}ms | message=${err.message}`,
        err.stack,
      );

      throw error;
    }
  }

  async findAll(search?: string): Promise<{ posts: PostResponseDto[] }> {
    const start = Date.now();

    console.log('[INFO]', `[PostService] [findAll] BEGIN${search ? ' | search provided' : ''}`);

    try {
      const posts = await this.postRepository.findAll(search);
      const response = {
        posts: posts.map((post) => PostMapper.toResponse(post)),
      };

      console.log(
        '[INFO]',
        `[PostService] [findAll] END | count=${posts.length} | duration=${Date.now() - start}ms`,
      );

      return response;
    } catch (error) {
      const duration = Date.now() - start;
      const err = error as Error;

      console.error(
        '[ERROR]',
        `[PostService] [findAll] ERROR | duration=${duration}ms | message=${err.message}`,
        err.stack,
      );

      throw error;
    }
  }

  async delete(id: string): Promise<PostResponseDto> {
    const start = Date.now();

    console.log('[INFO]', `[PostService] [delete] BEGIN >> id=${id}`);

    try {
      const post = await this.postRepository.findById(id);

      if (!post) {
        throw new AppException(ApiErrorCode.NOT_FOUND, 'Post not found', HttpStatus.NOT_FOUND);
      }

      await this.postRepository.delete(id);

      console.log(
        '[INFO]',
        `[PostService] [delete] END | id=${id} | duration=${Date.now() - start}ms`,
      );

      return PostMapper.toResponse(post);
    } catch (error) {
      const duration = Date.now() - start;
      const err = error as Error;

      console.error(
        '[ERROR]',
        `[PostService] [delete] ERROR | id=${id} | duration=${duration}ms | message=${err.message}`,
        err.stack,
      );

      throw error;
    }
  }
}
