import { getAllCategories } from '../data/categories';
import type { Category } from '../types';

export const categoryService = {
  getAll: (): Promise<Category[]> => Promise.resolve(getAllCategories()),
};
