import { categoryService } from '../services/categoryService';
import { useAsync } from './useAsync';
import type { Category } from '../types';

export const useCategories = (): { categories: Category[]; loading: boolean; error: string | null } => {
  const { data, loading, error } = useAsync(() => categoryService.getAll(), []);
  return { categories: data ?? [], loading, error };
};
