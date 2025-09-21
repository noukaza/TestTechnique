import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import type { ScrapingServicePort } from '../ports/scraping-service.port';
import { GetScrapingStatusDto } from '../../interfaces/rest/dto/get-scraping-status.dto';

export interface GetScrapingStatusResponse {
  id: string;
  status: string;
  progress: number;
  data: any;
  result: any;
  error: string | null;
}

@Injectable()
export class GetScrapingStatusUseCase {
  constructor(
    @Inject('ScrapingServicePort')
    private readonly scrapingService: ScrapingServicePort,
  ) {}

  async execute(
    request: GetScrapingStatusDto,
  ): Promise<GetScrapingStatusResponse> {
    try {
      const status = await this.scrapingService.getJobStatus(request.jobId);

      if (!status.id && status.status === 'not_found') {
        throw new NotFoundException(`Job with ID ${request.jobId} not found`);
      }

      return {
        id: status.id || request.jobId,
        status: status.status || 'unknown',
        progress: status.progress || 0,
        data: status.data || null,
        result: status.result || null,
        error: status.error || null,
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(`Failed to get job status: ${error.message}`);
    }
  }
}
