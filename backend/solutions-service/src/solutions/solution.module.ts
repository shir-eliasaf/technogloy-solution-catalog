import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { SolutionController } from './solution.controller';
import { SolutionService } from './solution.service';
import { Solution, SolutionSchema } from './schemas/solution.schema';
import { Category, CategorySchema } from './schemas/category.schema';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Solution.name, schema: SolutionSchema },
      { name: Category.name, schema: CategorySchema }, // ← זה חובה!
    ]),
  ],
  controllers: [SolutionController],
  providers: [SolutionService],
})
export class SolutionModule {}
