import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { ArticleModel } from './sequelize-article.model';
import * as dotenv from 'dotenv';

dotenv.config();

export const databaseConfig = (): SequelizeModuleOptions => ({
  dialect: 'mysql',
  host: process.env.MYSQL_HOST || 'localhost',
  port: parseInt(process.env.MYSQL_PORT || '3306', 10),
  username: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'newsdb',
  models: [ArticleModel],
  autoLoadModels: true,
  synchronize: false,
  logging: false,
});
