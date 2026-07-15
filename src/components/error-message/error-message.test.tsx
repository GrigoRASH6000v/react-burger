import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import { ErrorMessage } from './error-message';

describe('ErrorMessage', () => {
  it('должен соответствовать снепшоту', () => {
    const { asFragment } = render(<ErrorMessage text="Привет" />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('должен соответствовать снепшоту', () => {
    const { asFragment } = render(<ErrorMessage text="Привет" />);
    expect(asFragment()).toMatchSnapshot();
  });
});
