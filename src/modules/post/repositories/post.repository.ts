import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { RepositoryResultMapper } from '../../../infrastructure/database/mappers/repository-result.map';
import type { PostRecord } from '../../../shared/interfaces/post-record.interface';

import { PostModel } from '../models/post.model';

@Injectable()
export class PostRepository {
  constructor(
    @InjectModel(PostModel)
    private readonly postModel: typeof PostModel,
  ) {}

  async create(data: Pick<PostRecord, 'id' | 'name' | 'description'>): Promise<PostRecord> {
    return RepositoryResultMapper.toData<PostRecord>(await this.postModel.create(data));
  }

  async findAll(search?: string): Promise<PostRecord[]> {
    return RepositoryResultMapper.toData<PostRecord[]>(
      await this.postModel.findAll({
        ...(search
          ? {
              where: {
                name: {
                  [Op.iLike]: `%${search}%`,
                },
              },
            }
          : {}),
        order: [['created_at', 'DESC']],
      }),
    );
  }

  async findById(id: string): Promise<PostRecord | null> {
    return RepositoryResultMapper.toData<PostRecord | null>(await this.postModel.findByPk(id));
  }

  async delete(id: string): Promise<number> {
    return this.postModel.destroy({
      where: { id },
    });
  }
}
