import { IsString, IsUrl } from 'class-validator';

export class ScrapeArticlesDto {
  @IsString({ message: 'URL is required and must be a valid string' })
  @IsUrl({}, { message: 'Invalid URL format' })
  url: string;
}
