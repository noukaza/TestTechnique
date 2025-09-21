import { Article } from '../entities/article.entity';

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ArticlesRepositoryPort {
  saveMany(articles: Article[]): Promise<void>;
  findAllPaginated(
    options: PaginationOptions,
  ): Promise<PaginatedResult<Article>>;
  findRecentArticles(startDate: Date, endDate: Date): Promise<Article[]>;
}
