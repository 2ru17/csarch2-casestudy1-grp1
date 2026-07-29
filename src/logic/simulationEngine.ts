import type { Policy, ReadPolicy, SimStats, StepSnapshot } from '../types';

export function runSimulation(
  sequence: number[],
  numCacheBlocks: number,
  policy: Policy
): StepSnapshot[] {
  // TODO (Member 2): Implement the fully associative cache lookup here.
  // Empty stub so the project compiles.
  return [];
}

export function computeStats(
  snapshots: StepSnapshot[],
  hitTime: number,
  missPenalty: number,
  readPolicy: ReadPolicy
): SimStats {
  // TODO (Member 2): Calculate and return all 7 required statistics.
  return {
    totalAccess: 0,
    hitCount: 0,
    missCount: 0,
    hitRate: 0,
    missRate: 0,
    amat: 0,
    totalTime: 0,
  };
}
