import { Injectable } from '@nestjs/common';
import { ScraperPort } from '../../domain/ports/scraper.port';
import { ScraperFactory } from './scraper-factory';
import { Article } from 'src/domain/entities/article.entity';

@Injectable()
export class ScraperAdapter implements ScraperPort {
  constructor(private readonly scraperFactory: ScraperFactory) {}

  async scrape(url: string): Promise<Article[]> {
    const scraper = this.scraperFactory.getScraper(url);
    return scraper.scrape(url);
  }
}
