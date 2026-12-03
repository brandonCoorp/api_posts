import { IsOptional, IsString, MaxLength } from 'class-validator';

export class SearchPostsQueryDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  search?: string;
}
