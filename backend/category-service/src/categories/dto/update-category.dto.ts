import { PartialType } from '@nestjs/mapped-types';
import { CreateCategoryDto } from './create-category.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {
  @ApiProperty({
    example: 'Updated DevOps',
    description: 'Updated name of the category',
    required: false,
  })
  name?: string;

  @ApiProperty({
    example: 'Updated description',
    description: 'Updated description of the category',
    required: false,
  })
  description?: string;
}
