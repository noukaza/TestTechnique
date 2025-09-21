import { Injectable } from '@nestjs/common';
import { SiteScraperPort } from '../../domain/ports/site-scraper.port';

@Injectable()
export class ScraperFactory {
  private scrapers: SiteScraperPort[] = [];

  register(scraper: SiteScraperPort): void {
    this.scrapers.push(scraper);
  }

  getScraper(url: string): SiteScraperPort {
    const scraper = this.scrapers.find((s) => s.canHandle(url));
    if (!scraper) {
      throw new Error(`No scraper found for URL: ${url}`);
    }
    return scraper;
  }
}
