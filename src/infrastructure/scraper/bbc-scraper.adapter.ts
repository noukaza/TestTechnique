import { Injectable } from '@nestjs/common';
import { SiteScraperPort } from '../../domain/ports/site-scraper.port';
import { Article } from '../../domain/entities/article.entity';
import axios from 'axios';
import * as cheerio from 'cheerio';

@Injectable()
export class BbcScraperAdapter implements SiteScraperPort {
  canHandle(url: string): boolean {
    return url.includes('bbc.com/news') || url.includes('bbc.com');
  }

  async scrape(url: string): Promise<Article[]> {
    try {
      const { data } = await axios.get('https://bbc.com/news');
      const $ = cheerio.load(data);
      const results: Article[] = [];
      $('[data-testid="dundee-card"]').each((_, element) => {
        const card = $(element);
        const link =
          card.find('a[data-testid="internal-link"]').attr('href') || '';
        const title = card
          .find('h2[data-testid="card-headline"]')
          .text()
          .trim();

        const lastUpdated = card
          .find('[data-testid="card-metadata-lastupdated"]')
          .text()
          .trim();
        if (title && link && lastUpdated) {
          results.push(
            new Article(
              title,
              url,
              url + link,
              lastUpdated ? this.parseRelativeTime(lastUpdated) : undefined,
            ),
          );
        }
      });

      return results;
    } catch (error) {
      console.error('Error scraping Hacker News:', error);
      return [];
    }
  }

  parseRelativeTime(relative: string): Date | undefined {
    const now = new Date();
    const regex = /(\d+)\s*(min|mins?|hr|hrs?|day|days?)\s*ago/i;
    const match = relative.match(regex);
    if (!match) return undefined;

    const value = parseInt(match[1], 10);
    const unit = match[2].toLowerCase();

    switch (unit) {
      case 'min':
      case 'mins':
        now.setMinutes(now.getMinutes() - value);
        break;
      case 'hr':
      case 'hrs':
        now.setHours(now.getHours() - value);
        break;
      case 'day':
      case 'days':
        now.setDate(now.getDate() - value);
        break;
      default:
        return undefined;
    }

    return now;
  }
}
