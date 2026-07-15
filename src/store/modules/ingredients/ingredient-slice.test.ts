import { describe, it, expect } from 'vitest';

// eslint-disable-next-line import/no-named-as-default
import ingredientSlice, {
  setIngredients,
  selectIngredientsById,
} from './ingredient-slice';

import type { IngredientState } from './ingredient-slice';
import type { Ingredient } from '@/types/Ingredient';

const ingredient = (): Ingredient => ({
  _id: '1',
  name: '',
  proteins: 1,
  fat: 2,
  carbohydrates: 3,
  calories: 4,
  price: 5,
  image: '',
  image_mobile: '',
  image_large: '',
  __v: 12,
});

describe('counterSlice', () => {
  it('Должен возвращать начальное состояние', () => {
    const result = ingredientSlice(undefined, { type: '' });
    expect(result).toEqual({ list: [] });
  });

  it('Редьюсер setIngredients, должен устанавливать список ингридиентов', () => {
    const startState = {
      list: [],
    };
    const result = ingredientSlice(startState, setIngredients([ingredient()]));
    expect(result.list).toEqual([ingredient()]);
  });

  it('Селектор selectIngredientsById, должен возвращать ингридиент по переданному в него id', () => {
    const ingredientState: IngredientState = {
      list: [ingredient()],
    };

    const result = selectIngredientsById({ ingredients: ingredientState })('1');

    expect(result).toStrictEqual(ingredient());
  });
});
