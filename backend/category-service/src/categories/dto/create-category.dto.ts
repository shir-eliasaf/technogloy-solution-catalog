import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({
    example: 'DevOps',
    description: 'The unique name of the category',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'Tools and practices for CI/CD and cloud infrastructure',
    description: 'A brief description of the category',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
