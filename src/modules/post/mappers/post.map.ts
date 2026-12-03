import type { PostRecord } from '../../../shared/interfaces/post-record.interface';
import { PostResponseDto } from '../dtos/responses/post-response.dto';

export class PostMapper {
  static toResponse(post: PostRecord): PostResponseDto {
    return {
      id: post.id,
      name: post.name,
      description: post.description,
      created_at: post.created_at,
      updated_at: post.updated_at,
    };
  }
}
