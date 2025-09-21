import { Article } from '../entities/article.entity';

export interface SiteScraperPort {
  canHandle(url: string): boolean;
  scrape(url: string): Promise<Article[]>;
}
