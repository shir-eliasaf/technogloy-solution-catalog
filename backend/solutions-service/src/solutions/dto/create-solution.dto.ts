import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsUrl,
  IsNumber,
  IsArray,
  IsOptional,
  IsMongoId,
} from 'class-validator';

export class CreateSolutionDto {
  @ApiProperty({
    example: 'Awesome Tech Tool',
    description: 'The name of the technology solution',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'A modern tool for DevOps pipelines',
    description: 'A brief description of the solution',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    example: '64ea1f725c9aabcdef123456',
    description: 'The ID of the category this solution belongs to',
  })
  @IsNotEmpty()
  @IsMongoId()
  category: string; // Category ID

  @ApiProperty({
    example: 'https://example.com/solution',
    description: 'Official URL or homepage of the solution',
  })
  @IsNotEmpty()
  @IsUrl()
  url: string;

  @ApiProperty({
    example: 2025,
    description: 'The release year of the technology solution',
  })
  @IsNotEmpty()
  @IsNumber()
  releaseYear: number;

  @ApiProperty({
    example: ['1.0', '1.1', '2.0'],
    description: 'A list of versions available for the solution',
    type: [String],
  })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  versions: string[];

  @ApiProperty({
    example: ['64ea1f725c9aabcdef654321', '64ea1f725c9aabcdef987654'],
    description: 'IDs of competing solutions',
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  competitors?: string[];
}
