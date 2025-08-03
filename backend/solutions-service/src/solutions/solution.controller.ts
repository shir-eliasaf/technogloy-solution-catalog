import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
} from '@nestjs/common';
import { SolutionService } from './solution.service';
import { CreateSolutionDto } from './dto/create-solution.dto';
import { UpdateSolutionDto } from './dto/update-solution.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('solutions')
@Controller('solutions')
export class SolutionController {
  constructor(private readonly solutionService: SolutionService) {}

  @Get('search')
  @ApiOperation({
    summary: 'Search solutions by query and/or category(name/description)',
  })
  @ApiResponse({
    status: 200,
    description: 'Returns filtered solutions matching the search criteria.',
  })
  @ApiQuery({
    name: 'query',
    required: false,
    description: 'Text to search in name or description',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    description: 'Category name to filter by',
  })
  search(@Query('query') query?: string, @Query('category') category?: string) {
    return this.solutionService.searchSolutions(query, category);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new technology solution' })
  @ApiResponse({ status: 201, description: 'Solution successfully created.' })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  create(@Body() createSolutionDto: CreateSolutionDto) {
    return this.solutionService.create(createSolutionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all technology solutions' })
  @ApiResponse({
    status: 200,
    description: 'Returns a list of all technology solutions.',
  })
  findAll() {
    return this.solutionService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single solution by ID' })
  @ApiResponse({ status: 200, description: 'Returns the requested solution.' })
  @ApiResponse({ status: 404, description: 'Solution not found.' })
  findOne(@Param('id') id: string) {
    return this.solutionService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a solution by ID' })
  @ApiResponse({ status: 200, description: 'Solution successfully updated.' })
  @ApiResponse({ status: 404, description: 'Solution not found.' })
  update(
    @Param('id') id: string,
    @Body() updateSolutionDto: UpdateSolutionDto,
  ) {
    return this.solutionService.update(id, updateSolutionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a solution by ID' })
  @ApiResponse({ status: 200, description: 'Solution successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Solution not found.' })
  remove(@Param('id') id: string) {
    return this.solutionService.remove(id);
  }

  @Post(':id/competitors')
  @ApiOperation({ summary: 'Add a competitor to a solution' })
  @ApiResponse({
    status: 200,
    description: 'Competitor successfully added to the solution.',
  })
  @ApiResponse({
    status: 404,
    description: 'Solution or competitor not found.',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        competitorId: { type: 'string', example: '64ea1f725c9aabcdef123456' },
      },
      required: ['competitorId'],
    },
  })
  addCompetitor(
    @Param('id') id: string,
    @Body('competitorId') competitorId: string,
  ) {
    return this.solutionService.addCompetitor(id, competitorId);
  }
}
