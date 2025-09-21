import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { ScrapingJobData } from './scraping.processor';
import {
  ScrapingServicePort,
  ScrapingJobResult,
  ScrapingJobStatus,
} from '../../domain/ports/scraping-service.port';

@Injectable()
export class ScrapingService implements ScrapingServicePort {
  constructor(
    @InjectQueue('scraping') private scrapingQueue: Queue<ScrapingJobData>,
  ) {}

  async addScrapingJob(url: string): Promise<ScrapingJobResult> {
    const job = await this.scrapingQueue.add(
      'scrape-articles',
      {
        url,
      },
      {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      },
    );

    return { jobId: job.id as string };
  }

  async getJobStatus(jobId: string): Promise<ScrapingJobStatus> {
    const job = await this.scrapingQueue.getJob(jobId);

    if (!job) {
      return { status: 'not_found' };
    }

    return {
      id: job.id,
      status: await job.getState(),
      progress: job.progress as number,
      data: job.data,
      result: job.returnvalue,
      error: job.failedReason,
    };
  }
}
