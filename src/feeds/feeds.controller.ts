import { Controller, Get, Post, Query } from '@nestjs/common';
import { FeedsService } from './feeds.service.js';
import { QueryArticlesDto } from './dto/query-articles.dto.js';

@Controller('articles')
export class FeedsController {
    constructor(private readonly feedsService: FeedsService) {}
    
    @Get()
    getArticles(@Query() query: QueryArticlesDto) {
        return this.feedsService.getArticles(query);
    }

    @Post('collect')
    collect() {
        return this.feedsService.collect();
    }
}
