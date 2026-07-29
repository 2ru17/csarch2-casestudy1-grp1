import type { SimParams } from '../types';

export function isPowerOfTwo(n: number): boolean {
  if (n <= 0) return false;
  return (n & (n - 1)) === 0;
}

export function validateParams(p: SimParams): { valid: boolean; errors: Record<string, string> } {
  // TODO (Member 3): Validate parameters (e.g. power of 2) and return errors
  return { valid: true, errors: {} };
}

export function formatRate(rate: number): string {
  // TODO (Member 5): Format rate as percentage string
  return `${rate}%`;
}

export function formatTime(ns: number): string {
  // TODO (Member 5): Format time in nanoseconds
  return `${ns} ns`;
}
