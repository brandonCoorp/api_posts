import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

//Controllers
import { PostController } from './controllers/post.controller';

//Models
import { PostModel } from './models/post.model';

//Repositories
import { PostRepository } from './repositories/post.repository';

//Services
import { PostService } from './services/post.service';

@Module({
  imports: [SequelizeModule.forFeature([PostModel])],
  controllers: [PostController],
  providers: [PostService, PostRepository],
  exports: [PostService],
})
export class PostModule {}
