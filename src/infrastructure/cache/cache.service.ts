import { Injectable, Inject } from '@nestjs/common';
import { Redis } from 'ioredis';
import { Article } from '../../domain/entities/article.entity';
import { PaginatedResult } from '../../domain/ports/articles.repository.port';

@Injectable()
export class CacheService {
  private readonly CACHE_TTL = 3600;
  private readonly ARTICLES_CACHE_KEY = 'articles:paginated';

  constructor(@Inject('REDIS') private readonly redis: Redis) {}

  private async get<T>(key: string): Promise<T | null> {
    try {
      const cached = await this.redis.get(key);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      return null;
    }
  }

  private async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      if (ttl) {
        await this.redis.setex(key, ttl, jsonValue);
      } else {
        await this.redis.set(key, jsonValue);
      }
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  private async deletePattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } catch (error) {
      console.error('Cache delete pattern error:', error);
    }
  }

  getArticlesCacheKey(page: number, limit: number): string {
    return `${this.ARTICLES_CACHE_KEY}:${page}:${limit}`;
  }

  async getArticles(
    page: number,
    limit: number,
  ): Promise<PaginatedResult<Article> | null> {
    const key = this.getArticlesCacheKey(page, limit);
    return this.get<PaginatedResult<Article>>(key);
  }

  async setArticles(
    page: number,
    limit: number,
    data: PaginatedResult<Article>,
  ): Promise<void> {
    const key = this.getArticlesCacheKey(page, limit);
    await this.set(key, data, this.CACHE_TTL);
  }

  async invalidateArticlesCache(): Promise<void> {
    await this.deletePattern(`${this.ARTICLES_CACHE_KEY}:*`);
  }
}
