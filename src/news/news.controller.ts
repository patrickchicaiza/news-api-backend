import { Controller, Get, Query, Param } from '@nestjs/common';
import { NewsService } from './news.service';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get('headlines')
  getTopHeadlines(@Query('country') country?: string) {
    return this.newsService.getTopHeadlines(country);
  }

  @Get('search')
  searchNews(
    @Query('keyword') keyword: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.newsService.searchNews(keyword, from, to);
  }

  @Get('category/:category')
  getNewsByCategory(
    @Param('category') category: string,
    @Query('country') country?: string,
  ) {
    return this.newsService.getNewsByCategory(category, country);
  }
}