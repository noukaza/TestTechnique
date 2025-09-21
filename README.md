# News Scraping API

## Quick Start

### 1. Configuration

Copy the example configuration file:

```bash

cp  config.example.env  .env

```

### 2. Database Services

Start MySQL and Redis with Docker:

```bash

docker-compose  up  -d

```

### 3. Install Dependencies

```bash

npm  install

```

### 4. Database Migration

```bash

npx  sequelize-cli  db:migrate

```

### 5. Start Application

```bash

npm  run  start:dev

```

## Service Access

- **API** : http://localhost:3000

- **Redis Commander** : http://localhost:8081

- **MySQL** : localhost:3306

## Available Endpoints

### 1. **GET** `/articles` - Get all articles

**Description**: Retrieves all articles from the database with pagination support.

**Query Parameters**:

- `page` (optional, number): Page number for pagination (default: 1, max: 100)

- `limit` (optional, number): Number of articles per page (default: 10, max: 50)

**Example**:

```

GET /articles?page=1&limit=5

```

**Response**:

```json
{
  "data": [
    {
      "id": 1,

      "title": "Article Title",

      "url": "https://example.com",

      "publication_date": "2025-09-21T10:00:00Z",

      "source": "bbc",

      "created_at": "2025-09-21T10:30:00Z",

      "updated_at": "2025-09-21T10:30:00Z"
    }
  ],

  "meta": {
    "page": 1,

    "limit": 5,

    "total": 100,

    "totalPages": 20,

    "hasNext": true,

    "hasPrev": false
  }
}
```

### 2. **GET** `/articles/recent` - Get recent articles

**Description**: Retrieves the most recently published articles within a specified timeframe.

**Query Parameters**:

- `days` (optional, number): Articles published within last N days (default: 7, min: 1, max: 30)

**Example**:

```

GET /articles/recent?days=7

```

**Response**:

```json
{
  "data": [
    {
      "id": 1,

      "title": "Recent Article",

      "url": "https://example.com",

      "publication_date": "2025-09-21T10:00:00Z",

      "source": "hackernews",

      "created_at": "2025-09-21T10:30:00Z",

      "updated_at": "2025-09-21T10:30:00Z"
    }
  ],

  "count": 5,

  "timeframe": "7 days"
}
```

### 3. **POST** `/articles/scrape` - Start scraping

**Description**: Initiates the scraping process for articles from a specific URL.

**Request Body**:

```json
{
  "url": "https://news.ycombinator.com/"
}
```

**Body Parameters**:

- `url` (required, string): URL of the source website to scrape (must be a valid URL)

**Example Request**:

```json
{
  "url": "https://www.bbc.com/news"
}
```

**Response**:

```json
{
  "message": "Scraping job started successfully",

  "jobId": "scrape-job-123"
}
```

### 4. **GET** `/articles/scrape/status/:jobId` - Get scraping status

**Description**: Returns the status of a specific scraping job.

**Path Parameters**:

- `jobId` (required, string): The job ID returned from the scrape endpoint

**Example**:

```

GET /articles/scrape/status/scrape-job-123

```

**Response**:

```json
{
  "jobId": "scrape-job-123",

  "status": "completed",

  "progress": 100,

  "articlesFound": 25,

  "articlesSaved": 23,

  "errors": 2,

  "startedAt": "2025-09-21T10:00:00Z",

  "completedAt": "2025-09-21T10:03:00Z",

  "duration": "3 minutes"
}
```

## Architecture

- **NestJS** : Backend framework

- **MySQL** : Primary database

- **Redis** : Cache and message queue

- **BullMQ** : Job queue management for scraping

- **Sequelize** : MySQL ORM

## Configuration

The `.env` file should contain:

```env

MYSQL_HOST=localhost

MYSQL_PORT=3306

MYSQL_USER=root

MYSQL_PASSWORD=password

MYSQL_DATABASE=newsdb

REDIS_HOST=localhost

REDIS_PORT=6379

PORT=3000

NODE_ENV=development

```
