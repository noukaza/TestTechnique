import { IsString, IsNotEmpty, Length } from 'class-validator';

export class GetScrapingStatusDto {
  @IsString({ message: 'Job ID is required and must be a valid string' })
  @IsNotEmpty({ message: 'Job ID cannot be empty' })
  @Length(1, 255, { message: 'Invalid Job ID format' })
  jobId: string;
}
