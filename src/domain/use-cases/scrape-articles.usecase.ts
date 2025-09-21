import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import type { ScrapingServicePort } from '../ports/scraping-service.port';
import { ScrapeArticlesDto } from '../../interfaces/rest/dto/scrape-articles.dto';

export interface ScrapeArticlesResponse {
  message: string;
  jobId: string;
}

@Injectable()
export class ScrapeArticlesUseCase {
  constructor(
    @Inject('ScrapingServicePort')
    private readonly scrapingService: ScrapingServicePort,
  ) {}

  async execute(request: ScrapeArticlesDto): Promise<ScrapeArticlesResponse> {
    const allowedDomains = [
      'news.ycombinator.com',
      'ycombinator.com',
      'bbc.com',
      'www.bbc.com',
    ];
    const urlObj = new URL(request.url);
    const isAllowedDomain = allowedDomains.some(
      (domain) =>
        urlObj.hostname === domain || urlObj.hostname.endsWith('.' + domain),
    );

    if (!isAllowedDomain) {
      throw new BadRequestException(
        `Scraping not supported for domain: ${urlObj.hostname}. Supported domains: ${allowedDomains.join(', ')}`,
      );
    }

    try {
      const result = await this.scrapingService.addScrapingJob(request.url);

      return {
        message: 'Scraping job started successfully',
        jobId: result.jobId,
      };
    } catch (error) {
      throw new BadRequestException(
        `Failed to start scraping job: ${error.message}`,
      );
    }
  }
}
