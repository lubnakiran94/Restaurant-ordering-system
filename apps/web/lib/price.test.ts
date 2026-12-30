import { expect, test } from 'vitest';
import { formatPrice } from './price';

test('formats a price', () => {
  expect(formatPrice(500)).toBe('Rs 500');
});
