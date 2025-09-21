import { Module, OnModuleInit } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { BullModule } from '@nestjs/bullmq';
import { databaseConfig } from '../infrastructure/db/database.config';
import { ScraperAdapter } from '../infrastructure/scraper/scraper.adapter';
import { ArticleModel } from '../infrastructure/db/sequelize-article.model';
import { ArticlesRepositoryAdapter } from 'src/infrastructure/db/articles.repositroy.adapter';
import { ArticlesController } from 'src/interfaces/rest/articles.controller';
import { ScraperFactory } from '../infrastructure/scraper/scraper-factory';
import { HackerNewsScraperAdapter } from '../infrastructure/scraper/hackernews-scraper.adapter';
import { BbcScraperAdapter } from 'src/infrastructure/scraper/bbc-scraper.adapter';
import { ScrapingProcessor } from '../infrastructure/queue/scraping.processor';
import { ScrapingService } from '../infrastructure/queue/scraping.service';
import { CacheService } from '../infrastructure/cache/cache.service';
import { GetArticlesUseCase } from '../domain/use-cases/get-articles.usecase';
import { ScrapeArticlesUseCase } from '../domain/use-cases/scrape-articles.usecase';
import { GetRecentArticlesUseCase } from '../domain/use-cases/get-recent-articles.usecase';
import { GetScrapingStatusUseCase } from '../domain/use-cases/get-scraping-status.usecase';

@Module({
  imports: [
    SequelizeModule.forRoot(databaseConfig()),
    SequelizeModule.forFeature([ArticleModel]),
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: 'scraping',
    }),
  ],
  controllers: [ArticlesController],
  providers: [
    { provide: 'ArticlesRepositoryPort', useClass: ArticlesRepositoryAdapter },
    { provide: 'ScraperPort', useClass: ScraperAdapter },
    { provide: 'ScrapingServicePort', useClass: ScrapingService },
    GetArticlesUseCase,
    ScrapeArticlesUseCase,
    GetRecentArticlesUseCase,
    GetScrapingStatusUseCase,
    ScraperFactory,
    HackerNewsScraperAdapter,
    BbcScraperAdapter,
    ScrapingProcessor,
    ScrapingService,
    CacheService,
    {
      provide: 'REDIS',
      useFactory: () => {
        const Redis = require('ioredis');
        return new Redis({
          host: 'localhost',
          port: 6379,
        });
      },
    },
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly scraperFactory: ScraperFactory) {}

  onModuleInit() {
    this.scraperFactory.register(new HackerNewsScraperAdapter());
    this.scraperFactory.register(new BbcScraperAdapter());
  }
}
