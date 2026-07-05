import type { Ingredient } from '@/types/Ingredient';

export type OrderIngredient = Ingredient & {
  nId: string;
  moreCount?: number;
};
