import type { Ingredient } from '@/types/Ingredient';

export type OrderDetailIngredient = Ingredient & {
  nId: string;
  count: number;
};
