import { Injectable, Inject } from '@nestjs/common';
import type {
  ArticlesRepositoryPort,
  PaginatedResult,
} from '../ports/articles.repository.port';
import { Article } from '../entities/article.entity';
import { PaginationDto } from '../../interfaces/rest/dto/pagination.dto';

export interface GetArticlesResponse {
  data: Article[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

@Injectable()
export class GetArticlesUseCase {
  constructor(
    @Inject('ArticlesRepositoryPort')
    private readonly articlesRepository: ArticlesRepositoryPort,
  ) {}

  async execute(request: PaginationDto): Promise<GetArticlesResponse> {
    const page = Math.max(1, request.page || 1);
    const limit = Math.min(50, Math.max(1, request.limit || 10));

    const result: PaginatedResult<Article> =
      await this.articlesRepository.findAllPaginated({
        page,
        limit,
      });

    const totalPages = Math.ceil(result.total / result.limit);

    return {
      data: result.data,
      meta: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages,
        hasNext: result.page < totalPages,
        hasPrev: result.page > 1,
      },
    };
  }
}
