import { Module } from '@nestjs/common';
import { CategoryModule } from './categories/category.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { SolutionModule } from '../../solutions-service/src/solutions/solution.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://localhost:27017/categories-db',
    ),
    SolutionModule,
    CategoryModule,
  ],
})
export class AppModule {}
