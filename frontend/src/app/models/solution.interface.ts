import { Category } from './category.interface';

export interface Solution {
  _id: string;
  name: string;
  description: string;
  category: string | Category | null;
  url: string;
  releaseYear: number;
  versions: string[];
  competitors?: string[];
}
