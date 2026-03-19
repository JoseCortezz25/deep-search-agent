import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { SearchService } from './search.service';
import { SearchQueryDto } from './dto/search-query.dto';
import { DeepSearchDto } from './dto/deep-search.dto';

@ApiTags('search')
@ApiBearerAuth()
@UseGuards(ThrottlerGuard)
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @ApiOperation({ summary: 'Perform a basic web search' })
  @ApiResponse({ status: 200, description: 'Search results returned' })
  async search(@Query() query: SearchQueryDto) {
    return this.searchService.search(query);
  }

  @Post('deep')
  @ApiOperation({ summary: 'Perform a deep multi-step search with AI analysis' })
  @ApiResponse({ status: 200, description: 'Deep search results with AI synthesis' })
  async deepSearch(@Body() dto: DeepSearchDto) {
    return this.searchService.deepSearch(dto);
  }
}
