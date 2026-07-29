/**
 * types.ts
 * Shared TypeScript interfaces for the CSARCH2 Machine 6 Cache Simulator.
 * All members should import their types from this file.
 */

/** Cache replacement policy */
export type Policy = 'LRU' | 'MRU';

/** Read policy: how data is delivered to the CPU on a cache miss */
export type ReadPolicy = 'non-load-through' | 'load-through';

/** Test case sequence type */
export type TestCase = 'sequential' | 'mid-repeat' | 'random';

/**
 * Represents a single line (slot) in the fully associative cache.
 */
export interface CacheLine {
  valid: boolean;        // true if this line holds valid data
  tag: number | null;    // the main memory block number stored here
  lastUsed: number;      // logical timestamp (used by LRU/MRU to pick a victim)
}

/**
 * A snapshot of the entire simulation state after one memory access.
 * One snapshot is created for each block access in the sequence.
 */
export interface StepSnapshot {
  step: number;                  // 0-indexed step number
  cacheSnapshot: CacheLine[];    // deep copy of cache state AFTER this access
  accessBlock: number;           // which main memory block was accessed
  isHit: boolean;                // true = cache hit, false = cache miss
  hitIndex: number;              // cache line index that was hit (-1 if miss)
  replacedIndex: number;         // cache line index that was loaded/replaced (-1 if hit)
  replacedTag: number | null;    // block that was evicted to make room (null if no eviction)
  logEntry: string;              // human-readable description of this step
}

/**
 * All 7 required statistical outputs for one simulation run.
 */
export interface SimStats {
  totalAccess: number;   // total number of memory accesses
  hitCount: number;      // number of cache hits
  missCount: number;     // number of cache misses
  hitRate: number;       // hitCount / totalAccess (0 to 1)
  missRate: number;      // missCount / totalAccess (0 to 1)
  amat: number;          // Average Memory Access Time in ns
  totalTime: number;     // Total memory access time in ns
}

/**
 * User-configurable simulation parameters.
 */
export interface SimParams {
  blockSize: number;         // words per block (power of 2, min 2)
  numCacheBlocks: number;    // number of cache lines (power of 2, min 4)
  readPolicy: ReadPolicy;    // non-load-through or load-through
  hitTime: number;           // cache hit time in ns
  missPenalty: number;       // memory access penalty in ns
  testCase: TestCase;        // which test case sequence to generate
}

/**
 * The combined result of running both LRU and MRU simulations.
 * Stored in App.tsx state after clicking "Run Simulation".
 */
export interface SimulationResult {
  lruSnapshots: StepSnapshot[];
  mruSnapshots: StepSnapshot[];
  lruStats: SimStats;
  mruStats: SimStats;
  sequence: number[];          // the full access sequence that was simulated
}
