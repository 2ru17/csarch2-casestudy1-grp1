import type { TestCase } from '../types';

/** Access blocks 0..2n-1, then repeat the whole run once more. */
export function generateSequential(n: number): number[] {
  const half = Array.from({ length: 2 * n }, (_, i) => i);
  return [...half, ...half];
}

/** Ramp up to n, ramp up to 2n twice, ramp down to 0, ramp down from 2n-1 twice. */
export function generateMidRepeat(n: number): number[] {
  const firstHalf = Array.from({ length: n }, (_, i) => i);
  const full = Array.from({ length: 2 * n }, (_, i) => i);
  return [
    ...firstHalf,
    ...full, ...full,
    ...[...firstHalf].reverse(),
    ...[...full].reverse(), ...[...full].reverse(),
  ];
}

/** 64 random block accesses in [0, 1023], matching the 1024-block main memory. */
export function generateRandom(): number[] {
  return Array.from({ length: 64 }, () => Math.floor(Math.random() * 1024));
}

export function generateSequence(testCase: TestCase, n: number): number[] {
  if (testCase === 'sequential') return generateSequential(n);
  if (testCase === 'mid-repeat') return generateMidRepeat(n);
  return generateRandom();
}
