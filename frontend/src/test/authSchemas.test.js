import { describe, expect, it } from 'vitest';
import { loginSchema, signupSchema } from '../features/auth/authSchemas';

describe('authSchemas', () => {
  it('validates login credentials', () => {
    expect(loginSchema.safeParse({ email: 'bad', password: '' }).success).toBe(false);
    expect(
      loginSchema.safeParse({ email: 'aarav@example.com', password: 'Password@123' }).success
    ).toBe(true);
  });

  it('validates signup rules including password match', () => {
    const weak = signupSchema.safeParse({
      username: 'ab',
      email: 'user@example.com',
      password: 'weak',
      confirmPassword: 'weak',
    });
    expect(weak.success).toBe(false);

    const mismatch = signupSchema.safeParse({
      username: 'valid_user',
      email: 'user@example.com',
      password: 'Password1',
      confirmPassword: 'Password2',
    });
    expect(mismatch.success).toBe(false);

    const ok = signupSchema.safeParse({
      username: 'valid_user',
      email: 'user@example.com',
      password: 'Password1',
      confirmPassword: 'Password1',
    });
    expect(ok.success).toBe(true);
  });
});
