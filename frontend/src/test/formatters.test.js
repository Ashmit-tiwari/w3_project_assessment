import { describe, expect, it } from 'vitest';
import {
  extractErrorMessage,
  formatCount,
  formatRelativeTime,
  getInitials,
  validateImageFile,
} from '../utils/formatters';

describe('formatters', () => {
  it('computes initials cleanly', () => {
    expect(getInitials('aarav_dev')).toBe('AD');
    expect(getInitials('Priya')).toBe('PR');
    expect(getInitials('')).toBe('U');
  });

  it('formats relative timestamps', () => {
    const now = new Date();
    expect(formatRelativeTime(now.toISOString())).toBe('Just now');

    const threeMinAgo = new Date(now.getTime() - 3 * 60 * 1000).toISOString();
    expect(formatRelativeTime(threeMinAgo)).toBe('3 minutes ago');

    const twoHrsAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();
    expect(formatRelativeTime(twoHrsAgo)).toBe('2 hours ago');
  });

  it('formats compact counts', () => {
    expect(formatCount(42)).toBe('42');
    expect(formatCount(1500)).toBe('1.5K');
    expect(formatCount(2000000)).toBe('2M');
  });

  it('validates image file type and size', () => {
    const allowed = ['image/jpeg', 'image/png'];
    const maxBytes = 1024 * 1024;

    const badType = { type: 'application/pdf', size: 100 };
    expect(validateImageFile(badType, allowed, maxBytes)).toMatch(/valid image/i);

    const tooLarge = { type: 'image/png', size: maxBytes + 1 };
    expect(validateImageFile(tooLarge, allowed, maxBytes)).toMatch(/1 MB or less/i);

    const valid = { type: 'image/jpeg', size: 500 };
    expect(validateImageFile(valid, allowed, maxBytes)).toBeNull();
  });

  it('extracts readable error messages', () => {
    expect(extractErrorMessage({ response: { data: { message: 'Invalid credentials' } } })).toBe(
      'Invalid credentials'
    );
    expect(extractErrorMessage({ message: 'Network Error' })).toMatch(/network error/i);
  });
});
