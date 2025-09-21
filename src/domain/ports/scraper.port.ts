import { Article } from '../entities/article.entity';

export interface ScraperPort {
  scrape(url: string): Promise<Article[]>;
}
