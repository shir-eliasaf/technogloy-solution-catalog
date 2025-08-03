import { PartialType } from '@nestjs/mapped-types';
import { CreateSolutionDto } from './create-solution.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateSolutionDto extends PartialType(CreateSolutionDto) {
  @ApiProperty({
    example: 'Updated Solution Name',
    description: 'Updated name of the solution',
    required: false,
  })
  name?: string;

  @ApiProperty({
    example: 'Updated description',
    description: 'Updated description of the solution',
    required: false,
  })
  description?: string;

  @ApiProperty({
    example: '64ea1f725c9aabcdef123456',
    description: 'Updated category ID',
    required: false,
  })
  category?: string;

  @ApiProperty({
    example: 'https://example.com/updated-solution',
    description: 'Updated URL',
    required: false,
  })
  url?: string;

  @ApiProperty({
    example: 2026,
    description: 'Updated release year',
    required: false,
  })
  releaseYear?: number;

  @ApiProperty({
    example: ['2.0', '2.1'],
    description: 'Updated list of versions',
    required: false,
    type: [String],
  })
  versions?: string[];

  @ApiProperty({
    example: ['64ea1f725c9aabcdef654321'],
    description: 'Updated list of competitor solution IDs',
    required: false,
    type: [String],
  })
  competitors?: string[];
}
