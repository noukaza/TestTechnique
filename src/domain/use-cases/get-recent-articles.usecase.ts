import { Injectable, Inject } from '@nestjs/common';
import type { ArticlesRepositoryPort } from '../ports/articles.repository.port';
import { Article } from '../entities/article.entity';
import { GetRecentArticlesDto } from '../../interfaces/rest/dto/get-recent-articles.dto';

export interface GetRecentArticlesResponse {
  data: Article[];
  meta: {
    period: string;
    total: number;
    days: number;
  };
}

@Injectable()
export class GetRecentArticlesUseCase {
  constructor(
    @Inject('ArticlesRepositoryPort')
    private readonly articlesRepository: ArticlesRepositoryPort,
  ) {}

  async execute(
    request: GetRecentArticlesDto,
  ): Promise<GetRecentArticlesResponse> {
    const validDays = Math.max(1, Math.min(30, request.days || 7));

    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - validDays);

    const articles = await this.articlesRepository.findRecentArticles(
      startDate,
      endDate,
    );

    return {
      data: articles,
      meta: {
        period: `${validDays} days`,
        total: articles.length,
        days: validDays,
      },
    };
  }
}
