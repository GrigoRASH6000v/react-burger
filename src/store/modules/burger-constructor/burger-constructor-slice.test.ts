import { describe, it, expect } from 'vitest';

// eslint-disable-next-line import/no-named-as-default
import burgerConstructorSlice, {
  setBun,
  addIngredient,
  removeIngredient,
  sortIngredient,
  clearConstructor,
  initialState,
} from './burger-constructor-slice';

import type { IngredientForConstructor } from '@/types/Ingredient';

const ingredient = (): IngredientForConstructor => ({
  cId: '123',
  id: '1234',
  image: 'test url',
  name: 'test name',
  price: 100,
  type: 'bun',
});

const ingredientSecond = (): IngredientForConstructor => ({
  cId: '321',
  id: '4321',
  image: 'test url 2',
  name: 'test name 2',
  price: 200,
  type: 'bun',
});

describe('burgerConstructorSlice', () => {
  it('Должен возвращать начальное состояние', () => {
    const result = burgerConstructorSlice(undefined, { type: '' });
    expect(result).toEqual({ bun: null, ingredients: [] });
  });

  it('Редьюсер setBun, должен устанавливать булку (bun)', () => {
    const result = burgerConstructorSlice(initialState, setBun(ingredient()));
    expect(result.bun).toEqual(ingredient());
  });

  it('Редьюсер addIngredient, должен добавить ингредиент в список ингредиентов', () => {
    const result = burgerConstructorSlice(initialState, addIngredient(ingredient()));
    expect(result.ingredients).toEqual([ingredient()]);
  });

  it('Редьюсер removeIngredient, должен удалить ингредиент из список ингредиентов', () => {
    const fillState = { bun: null, ingredients: [ingredient()] };
    const result = burgerConstructorSlice(fillState, removeIngredient('123'));
    expect(result.ingredients).toEqual([]);
  });

  it('Редьюсер clearConstructor, должен очищать стейт', () => {
    const fillState = { bun: ingredient(), ingredients: [ingredient()] };
    const result = burgerConstructorSlice(fillState, clearConstructor());
    expect(result).toEqual(initialState);
  });

  it('Редьюсер sortIngredient, должен сортировать  игридиенты по индексу', () => {
    const fillState = { bun: null, ingredients: [ingredient(), ingredientSecond()] };
    const result = burgerConstructorSlice(
      fillState,
      sortIngredient({ fromIndex: 1, toIndex: 0 })
    );
    expect(result.ingredients).toEqual([ingredientSecond(), ingredient()]);
  });
});
