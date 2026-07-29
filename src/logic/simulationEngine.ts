import type { Policy, ReadPolicy, SimStats, StepSnapshot, CacheLine } from '../types';

function makeSnapshot(
  step: number,
  cache: CacheLine[],
  accessBlock: number,
  isHit: boolean,
  hitIndex: number,
  replacedIndex: number,
  replacedTag: number | null
): StepSnapshot {
  return {
    step,
    cacheSnapshot: cache.map(line => ({ ...line })), // Deep copy
    accessBlock,
    isHit,
    hitIndex,
    replacedIndex,
    replacedTag,
    logEntry: isHit 
      ? `HIT: Block ${accessBlock} found in Cache Line ${hitIndex}` 
      : `MISS: Block ${accessBlock} loaded into Cache Line ${replacedIndex}` + (replacedTag !== null ? ` (Evicted Block ${replacedTag})` : '')
  };
}

function findVictim(cache: CacheLine[], policy: Policy): number {
  if (policy === 'LRU') {
    // Evict the line with the smallest lastUsed (least recently used)
    return cache.reduce((minIdx, line, idx, arr) =>
      line.lastUsed < arr[minIdx].lastUsed ? idx : minIdx, 0);
  } else {
    // Evict the line with the largest lastUsed (most recently used)
    return cache.reduce((maxIdx, line, idx, arr) =>
      line.lastUsed > arr[maxIdx].lastUsed ? idx : maxIdx, 0);
  }
}

export function runSimulation(
  sequence: number[],
  numCacheBlocks: number,
  policy: Policy
): StepSnapshot[] {
  let cache: CacheLine[] = Array.from({ length: numCacheBlocks }, () => ({
    valid: false, tag: null, lastUsed: 0
  }));
  let time = 0;
  const snapshots: StepSnapshot[] = [];

  for (let i = 0; i < sequence.length; i++) {
    time++;
    const block = sequence[i];

    // Fully associative: search all lines for a matching tag
    const hitIdx = cache.findIndex(line => line.valid && line.tag === block);

    if (hitIdx !== -1) {
      // HIT: update lastUsed timestamp
      cache[hitIdx].lastUsed = time;
      snapshots.push(makeSnapshot(i, cache, block, true, hitIdx, -1, null));
    } else {
      // MISS: fill an empty slot first; if none, evict a victim
      let targetIdx = cache.findIndex(line => !line.valid);
      if (targetIdx === -1) targetIdx = findVictim(cache, policy);

      const evictedTag = cache[targetIdx].valid ? cache[targetIdx].tag : null;
      cache[targetIdx] = { valid: true, tag: block, lastUsed: time };
      snapshots.push(makeSnapshot(i, cache, block, false, -1, targetIdx, evictedTag));
    }
  }

  return snapshots;
}

export function computeStats(
  snapshots: StepSnapshot[],
  hitTime: number,
  missPenalty: number,
  readPolicy: ReadPolicy
): SimStats {
  const totalAccess = snapshots.length;
  
  // Guard against divide by zero if sequence is empty
  if (totalAccess === 0) {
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

  const hitCount = snapshots.filter(s => s.isHit).length;
  const missCount = totalAccess - hitCount;
  const hitRate = hitCount / totalAccess;
  const missRate = missCount / totalAccess;

  // Non-load-through: after loading from memory, CPU reads from cache (extra hitTime)
  // Load-through: data goes directly to CPU from memory, no extra cache read
  const missCost = readPolicy === 'load-through'
    ? missPenalty
    : missPenalty + hitTime;

  const amat = hitTime + missRate * missPenalty;
  const totalTime = hitCount * hitTime + missCount * missCost;

  return { totalAccess, hitCount, missCount, hitRate, missRate, amat, totalTime };
}
