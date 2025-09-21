import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { SiteScraperPort } from '../../domain/ports/site-scraper.port';
import { Article } from '../../domain/entities/article.entity';

@Injectable()
export class HackerNewsScraperAdapter implements SiteScraperPort {
  canHandle(url: string): boolean {
    return (
      url.includes('news.ycombinator.com') || url.includes('ycombinator.com')
    );
  }

  async scrape(url: string): Promise<Article[]> {
    // console.log(`Scraping Hacker News URL: ${url}`);

    try {
      const { data } = await axios.get('https://news.ycombinator.com/');
      const $ = cheerio.load(data);
      const results: Article[] = [];
      // console.log(data);
      $('.athing.submission').each((_, element) => {
        // const rank = $(element).find('.rank').text().trim();
        const title = $(element).find('.titleline a').text().trim();
        let link = $(element).find('.titleline a').attr('href') as string;
        // const site = $(element).find('.sitestr').text().trim();
        // const urlSite = $(element).attr('href');
        // console.log({ rank, title, link, site, score, urlSite });
        if (title && link) {
          link = link.startsWith('http') ? link : url + link;
          results.push(new Article(title, url, link));
        }
      });

      // console.log(results);
      return results;
    } catch (error) {
      console.error('Error scraping Hacker News:', error);
      return [];
    }
  }
}
