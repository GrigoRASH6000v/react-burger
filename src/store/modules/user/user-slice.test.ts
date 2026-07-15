import { describe, it, expect } from 'vitest';

// eslint-disable-next-line import/no-named-as-default
import userSlice, { setUser } from './user-slice';

import type { User } from '@/types/user';

const user = (): User => ({
  name: 'test 123',
  email: 'test@test.com',
  password: '1234',
});

describe('userSlice', (): void => {
  it('Должен возвращать начальное состояние', () => {
    const result = userSlice(undefined, { type: '' });
    expect(result).toEqual({ user: null });
  });

  it('Редьюсер setUser, должен устанавливать данные юзера', () => {
    const startState = {
      user: null,
    };
    const result = userSlice(startState, setUser(user()));
    expect(result.user).toEqual(user());
  });
});
