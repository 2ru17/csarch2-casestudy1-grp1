import type { SimParams } from '../types';

export function isPowerOfTwo(n: number): boolean {
  if (n <= 0) return false;
  return (n & (n - 1)) === 0;
}

export function validateParams(p: SimParams): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!isPowerOfTwo(p.blockSize) || p.blockSize < 2)
    errors.blockSize = 'Must be a power of 2 and at least 2';
  if (!isPowerOfTwo(p.numCacheBlocks) || p.numCacheBlocks < 4)
    errors.numCacheBlocks = 'Must be a power of 2 and at least 4';
  if (p.hitTime <= 0) errors.hitTime = 'Must be a positive number';
  if (p.missPenalty <= 0) errors.missPenalty = 'Must be a positive number';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function formatRate(rate: number): string {
  // TODO (Member 5): Format rate as percentage string
  return `${rate}%`;
}

export function formatTime(ns: number): string {
  // TODO (Member 5): Format time in nanoseconds
  return `${ns} ns`;
}
