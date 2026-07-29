import type { SimParams } from '../types';

export function isPowerOfTwo(n: number): boolean {
  // TODO (Member 2): Return true if n is a power of 2
  return true;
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
