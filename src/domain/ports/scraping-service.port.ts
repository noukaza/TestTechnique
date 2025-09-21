export interface ScrapingJobResult {
  jobId: string;
}

export interface ScrapingJobStatus {
  id?: string;
  status?: string;
  progress?: number;
  data?: any;
  result?: any;
  error?: string;
}

export interface ScrapingServicePort {
  addScrapingJob(url: string): Promise<ScrapingJobResult>;
  getJobStatus(jobId: string): Promise<ScrapingJobStatus>;
}
