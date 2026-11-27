import { describe, it, expect } from 'vitest';
import { formatPrice, formatDate } from './format';

describe('formatPrice', () => {
  it('formats USD with 2 decimals', () => {
    expect(formatPrice(189)).toBe('$189.00');
    expect(formatPrice(1234.5)).toBe('$1,234.50');
  });

  it('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });
});

describe('formatDate', () => {
  it('formats an ISO date as a long US date', () => {
    expect(formatDate('2026-03-15')).toBe('March 15, 2026');
  });
});
