import { InjectModel } from '@nestjs/sequelize';
import { Injectable } from '@nestjs/common';
import { Op } from 'sequelize';
import {
  ArticlesRepositoryPort,
  PaginationOptions,
  PaginatedResult,
} from '../../domain/ports/articles.repository.port';
import { Article } from '../../domain/entities/article.entity';
import { ArticleModel } from './sequelize-article.model';
import { CacheService } from '../cache/cache.service';

@Injectable()
export class ArticlesRepositoryAdapter implements ArticlesRepositoryPort {
  constructor(
    @InjectModel(ArticleModel) private model: typeof ArticleModel,
    private readonly cacheService: CacheService,
  ) {}

  async saveMany(articles: Article[]): Promise<void> {
    for (const article of articles) {
      try {
        await this.model.upsert({
          title: article.title,
          source: article.source,
          publication_date: article.publication_date,
          url: article.url,
        } as ArticleModel);
      } catch (error) {
        console.error(
          `Error saving article "${article.title}":`,
          error.message,
        );
      }
    }

    await this.cacheService.invalidateArticlesCache();
  }

  async findAllPaginated(
    options: PaginationOptions,
  ): Promise<PaginatedResult<Article>> {
    const { page, limit } = options;

    const cached = await this.cacheService.getArticles(page, limit);
    if (cached) {
      return cached;
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await this.model.findAndCountAll({
      order: [['publication_date', 'DESC']],
      limit: Number(limit),
      offset: Number(offset),
    });

    const articles = rows.map(
      (r) => new Article(r.title, r.source, r.url, r.publication_date, r.id),
    );

    const result = {
      data: articles,
      total: count,
      page,
      limit,
    };
    await this.cacheService.setArticles(page, limit, result);
    return result;
  }

  async findRecentArticles(startDate: Date, endDate: Date): Promise<Article[]> {
    const rows = await this.model.findAll({
      where: {
        publication_date: {
          [Op.between]: [startDate, endDate],
        },
      },
      order: [['publication_date', 'DESC']],
    });

    return rows.map(
      (r) => new Article(r.title, r.source, r.url, r.publication_date, r.id),
    );
  }
}
