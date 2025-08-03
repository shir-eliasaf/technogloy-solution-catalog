import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SolutionDocument = Solution & Document;

@Schema()
export class Solution {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  category: Types.ObjectId;

  @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  releaseYear: number;

  @Prop({ type: [String], required: true })
  versions: string[];

  @Prop([{ type: Types.ObjectId, ref: 'Solution' }])
  competitors: Types.ObjectId[];
}

export const SolutionSchema = SchemaFactory.createForClass(Solution);
