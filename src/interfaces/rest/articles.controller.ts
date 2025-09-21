import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { PaginationDto } from './dto/pagination.dto';
import { ScrapeArticlesDto } from './dto/scrape-articles.dto';
import { GetScrapingStatusDto } from './dto/get-scraping-status.dto';
import { GetRecentArticlesDto } from './dto/get-recent-articles.dto';
import { GetArticlesUseCase } from '../../domain/use-cases/get-articles.usecase';
import { ScrapeArticlesUseCase } from '../../domain/use-cases/scrape-articles.usecase';
import { GetRecentArticlesUseCase } from '../../domain/use-cases/get-recent-articles.usecase';
import { GetScrapingStatusUseCase } from '../../domain/use-cases/get-scraping-status.usecase';

@Controller('articles')
export class ArticlesController {
  constructor(
    private readonly getArticlesUseCase: GetArticlesUseCase,
    private readonly scrapeArticlesUseCase: ScrapeArticlesUseCase,
    private readonly getRecentArticlesUseCase: GetRecentArticlesUseCase,
    private readonly getScrapingStatusUseCase: GetScrapingStatusUseCase,
  ) {}

  @Post('scrape')
  async scrape(@Body() scrapeArticlesDto: ScrapeArticlesDto) {
    return await this.scrapeArticlesUseCase.execute(scrapeArticlesDto);
  }

  @Get('scrape/status/:jobId')
  async getScrapingStatus(@Param() getScrapingStatusDto: GetScrapingStatusDto) {
    return await this.getScrapingStatusUseCase.execute(getScrapingStatusDto);
  }

  @Get()
  async getAll(@Query() paginationDto: PaginationDto) {
    return await this.getArticlesUseCase.execute(paginationDto);
  }

  @Get('recent')
  async getRecentArticles(@Query() getRecentArticlesDto: GetRecentArticlesDto) {
    return await this.getRecentArticlesUseCase.execute(getRecentArticlesDto);
  }
}
