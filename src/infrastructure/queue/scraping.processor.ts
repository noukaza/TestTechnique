import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable, Inject } from '@nestjs/common';
import type { ScraperPort } from '../../domain/ports/scraper.port';
import type { ArticlesRepositoryPort } from '../../domain/ports/articles.repository.port';

export interface ScrapingJobData {
  url: string;
}

@Injectable()
@Processor('scraping')
export class ScrapingProcessor extends WorkerHost {
  constructor(
    @Inject('ScraperPort') private readonly scraper: ScraperPort,
    @Inject('ArticlesRepositoryPort')
    private readonly repository: ArticlesRepositoryPort,
  ) {
    super();
  }

  async process(
    job: Job<ScrapingJobData>,
  ): Promise<{ inserted: number; processed: number }> {
    const { url } = job.data;

    try {
      await job.updateProgress(10);

      const articles = await this.scraper.scrape(url);
      await job.updateProgress(50);

      await this.repository.saveMany(articles);
      await job.updateProgress(100);

      return {
        inserted: articles.length,
        processed: articles.length,
      };
    } catch (error) {
      console.error(`Scraping failed for URL: ${url}`, error);
      throw error;
    }
  }
}
