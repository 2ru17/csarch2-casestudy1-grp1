# CSARCH2 Machine 6: Cache Memory Simulator -- Implementation Plan

## Team Members & Task Assignments

1. **Neil Jr. Gutang** — [x] Project Setup + App Shell + Mantine Theme
2. **Allisha Kate Wong** — [x] Simulation Engine (Core Logic)
3. **[Member 3 Name Here]** — [ ] Sequence Generator + Input Panel
4. **Myrvin Quijano** — [ ] Cache Table + Trace Controls
5. **[Member 5 Name Here]** — [ ] Trace Log + Stats Card + README



## Goal

Build a web-based cache memory simulator that compares **Fully Associative (FA) + LRU** against **Fully Associative (FA) + MRU** replacement policies. The app is built with **React + Vite + TypeScript**, styled with **Mantine UI** and a custom dark theme, deployed to **GitHub Pages**, and runs entirely in the browser with no backend.

The simulator lets users configure cache parameters, pick from 3 test case generators, then run both replacement policies side by side to compare cache hits, misses, rates, and timing stats. It includes a step-by-step trace with forward/back navigation and a text log.



## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool and dev server |
| TypeScript | Type safety across the 5-member team |
| Mantine v7 | UI component library (inputs, cards, tables, buttons) |
| `@mantine/hooks` | Useful hooks like `useInterval` for auto-play |
| Vanilla CSS (custom) | Dark theme color variables, layout, simulation-specific styles |
| GitHub Actions | Automated deployment to GitHub Pages |



## Architecture Overview

```mermaid
graph TD
    A[App.tsx -- Root Layout + State] --> B[InputPanel.tsx]
    A --> C[SimulationSection.tsx]
    A --> D[StatsSection.tsx]

    B --> B1[MantineNumberInput for block size, cache blocks, timing]
    B --> B2[MantineSelect for read policy and test case]
    B --> B3[SequencePreview.tsx]

    C --> C1[CacheTable.tsx -- LRU side]
    C --> C2[CacheTable.tsx -- MRU side]
    C --> C3[TraceControls.tsx -- step fwd/back, play/pause, final snapshot]
    C --> C4[TraceLog.tsx -- scrollable text log]

    D --> D1[StatsCard.tsx -- LRU stats]
    D --> D2[StatsCard.tsx -- MRU stats]

    E[simulationEngine.ts] --> E1[runSimulation]
    E --> E2[findVictim -- LRU or MRU]
    E --> E3[computeStats]

    F[sequenceGenerator.ts] --> F1[generateSequential]
    F --> F2[generateMidRepeat]
    F --> F3[generateRandom]

    G[types.ts] --> G1[CacheLine, StepSnapshot, SimStats, SimParams]
    G[utils.ts] --> G2[isPowerOfTwo, validateParams]
```

### Single-page layout (top to bottom)

1. **Header** -- project title, group info
2. **Input Panel** -- all parameters and test case selection
3. **Simulation View** -- side-by-side cache tables (LRU left, MRU right), trace controls, text log
4. **Stats Section** -- side-by-side stat cards



## System Parameters (Inputs)

| Parameter | Mantine Component | Constraints | Default |
|---|---|---|---|
| Block Size (words) | `NumberInput` | Power of 2, min 2 | 16 |
| Number of Cache Blocks | `NumberInput` | Power of 2, min 4 | 16 |
| Main Memory Size | `TextInput` disabled | Always 1024 blocks | 1024 |
| Read Policy | `Select` | Non-load-through / Load-through | Non-load-through |
| Cache Hit Time (ns) | `NumberInput` | Positive integer | 1 |
| Miss Penalty (ns) | `NumberInput` | Positive integer, auto = 10 * blockSize | auto-calculated |
| Test Case | `Select` | Sequential / Mid-repeat / Random | Sequential |

**Validation rules:**
- Block size and cache block count must be powers of 2.
- Show Mantine `error` prop inline on the input for invalid values.
- Disable the "Run Simulation" button if any field is invalid.



## Test Case Sequence Generation

Let `n` = number of cache blocks.

### Sequential
Access blocks `0` to `2n-1`, repeat the whole sequence 2 times.
```
[0, 1, ..., 2n-1,  0, 1, ..., 2n-1]
```

### Mid-repeat Blocks
```
[0..n-1,  0..2n-1, 0..2n-1,  (n-1)..0,  (2n-1)..0, (2n-1)..0]
```
Example for n=4:
```
0,1,2,3, 0,1,2,3,4,5,6,7, 0,1,2,3,4,5,6,7, 3,2,1,0, 7,6,5,4,3,2,1,0, 7,6,5,4,3,2,1,0
```

### Random
64 random integers in `[0, 1023]` using `Math.random()`.



## File Structure

```
csarch2-casestudy1-grp1/
  index.html
  vite.config.ts
  tsconfig.json
  tsconfig.node.json
  package.json
  .github/
    workflows/
      deploy.yml            -- GitHub Actions deploy to Pages
  src/
    main.tsx                -- React entry point, MantineProvider setup
    App.tsx                 -- Root component, holds all simulation state
    types.ts                -- All shared TypeScript interfaces
    assets/
      style.css             -- Dark theme CSS variables, layout, simulation styles
    components/
      InputPanel.tsx        -- All parameter inputs, test case selector, run button
      SequencePreview.tsx   -- Displays generated sequence below the form
      CacheTable.tsx        -- Visual cache memory table (reused for LRU and MRU)
      TraceControls.tsx     -- Step forward/back, play/pause, jump to end
      TraceLog.tsx          -- Scrollable text log of the trace
      StatsCard.tsx         -- Displays the 7 required statistics
    logic/
      simulationEngine.ts   -- Pure TS simulation logic (no React imports)
      sequenceGenerator.ts  -- Sequence generators for all 3 test cases
      utils.ts              -- Validation helpers
  public/
    favicon.ico
  planning.md               -- This file
  README.md
  Specs.md
```



## Shared TypeScript Types (`src/types.ts`)

This file must be created first. All members import their types from here to ensure consistency.

```ts
export type Policy = 'LRU' | 'MRU';
export type ReadPolicy = 'non-load-through' | 'load-through';
export type TestCase = 'sequential' | 'mid-repeat' | 'random';

export interface CacheLine {
  valid: boolean;
  tag: number | null;
  lastUsed: number;
}

export interface StepSnapshot {
  step: number;                    // 0-indexed
  cacheSnapshot: CacheLine[];      // deep copy of cache state after this access
  accessBlock: number;             // which block was accessed
  isHit: boolean;
  hitIndex: number;                // cache line index hit (-1 if miss)
  replacedIndex: number;           // cache line index replaced (-1 if no eviction)
  replacedTag: number | null;      // tag that was evicted
  logEntry: string;                // human-readable description of this step
}

export interface SimStats {
  totalAccess: number;
  hitCount: number;
  missCount: number;
  hitRate: number;        // 0 to 1
  missRate: number;       // 0 to 1
  amat: number;           // in ns
  totalTime: number;      // in ns
}

export interface SimParams {
  blockSize: number;
  numCacheBlocks: number;
  readPolicy: ReadPolicy;
  hitTime: number;
  missPenalty: number;
  testCase: TestCase;
}

export interface SimulationResult {
  lruSnapshots: StepSnapshot[];
  mruSnapshots: StepSnapshot[];
  lruStats: SimStats;
  mruStats: SimStats;
  sequence: number[];
}
```



## Core Simulation Logic

`src/logic/simulationEngine.ts` -- pure functions, no React imports, easy to test independently.

### Full Simulation Algorithm

```ts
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
```

### Stats Computation

```ts
export function computeStats(
  snapshots: StepSnapshot[],
  hitTime: number,
  missPenalty: number,
  readPolicy: ReadPolicy
): SimStats {
  const totalAccess = snapshots.length;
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
```



## React Components

### `main.tsx`
Sets up `MantineProvider` with a custom dark theme:
```tsx
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import './assets/style.css';

const theme = createTheme({
  colorScheme: 'dark',
  primaryColor: 'blue',
  fontFamily: 'Inter, system-ui, sans-serif',
  fontFamilyMonospace: 'JetBrains Mono, Fira Code, monospace',
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <MantineProvider theme={theme} defaultColorScheme="dark">
    <App />
  </MantineProvider>
);
```

### `App.tsx`
Root component. Holds all state with `useState`. No prop drilling -- passes down only what each child needs.

Key state:
```ts
const [params, setParams] = useState<SimParams>(defaultParams);
const [result, setResult] = useState<SimulationResult | null>(null);
const [currentStep, setCurrentStep] = useState(0);
const [isPlaying, setIsPlaying] = useState(false);
```

Auto-play using `@mantine/hooks`:
```tsx
import { useInterval } from '@mantine/hooks';

useInterval(() => {
  setCurrentStep(s => {
    if (s >= (result?.lruSnapshots.length ?? 1) - 1) {
      setIsPlaying(false);
      return s;
    }
    return s + 1;
  });
}, 500, { autoInvoke: isPlaying });
```

Run handler:
```tsx
const handleRun = (p: SimParams) => {
  const seq = generateSequence(p.testCase, p.numCacheBlocks);
  const lruSnaps = runSimulation(seq, p.numCacheBlocks, 'LRU');
  const mruSnaps = runSimulation(seq, p.numCacheBlocks, 'MRU');
  setResult({
    lruSnapshots: lruSnaps,
    mruSnapshots: mruSnaps,
    lruStats: computeStats(lruSnaps, p.hitTime, p.missPenalty, p.readPolicy),
    mruStats: computeStats(mruSnaps, p.hitTime, p.missPenalty, p.readPolicy),
    sequence: seq,
  });
  setCurrentStep(0);
  setIsPlaying(false);
};
```

### `InputPanel.tsx`
- Uses Mantine `NumberInput`, `Select`, `Button`, `Group`, `Stack`, `Text`
- Calls `onChange` for each field and keeps local state
- Power-of-2 validation shown via Mantine `error` prop on `NumberInput`
- "Run Simulation" button disabled if any field is invalid
- Emits `onRun(params)` to parent

### `CacheTable.tsx`
Props:
```ts
interface CacheTableProps {
  label: string;           // "FA + LRU" or "FA + MRU"
  cacheState: CacheLine[];
  highlightIndex: number;  // the line affected this step
  isHit: boolean;          // true = hit (green), false = miss/evict (orange)
  accessBlock: number;
}
```
- Uses Mantine `Table` component
- Columns: Line #, Valid, Block Tag, Last Used
- Row with `highlightIndex` gets a CSS class: `hit-row` or `miss-row`
- CSS transition on `background-color` (0.3s ease)
- If no simulation yet, shows Mantine `Center` + `Text` placeholder

### `TraceControls.tsx`
Props:
```ts
interface TraceControlsProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
  onJumpToEnd: () => void;
}
```
- Uses Mantine `Button`, `Group`, `Progress`, `Text`
- Buttons: "Prev", "Next", "Play / Pause", "Final Snapshot"
- Prev disabled at step 0, Next disabled at last step
- Progress bar: `value={(currentStep / (totalSteps - 1)) * 100}`

### `TraceLog.tsx`
Props:
```ts
interface TraceLogProps {
  logEntries: string[];  // all log strings from all snapshots
  currentStep: number;
}
```
- Renders `logEntries.slice(0, currentStep + 1)`
- Uses Mantine `ScrollArea` with fixed height (e.g. 250px)
- Auto-scrolls to bottom via `useEffect` + `ref` when `currentStep` changes
- Hits styled in green, misses in orange using `data-hit` attribute + CSS

### `StatsCard.tsx`
Props:
```ts
interface StatsCardProps {
  label: string;
  stats: SimStats;
}
```
- Uses Mantine `Card`, `Text`, `Group`, `Badge`, `Divider`
- Displays all 7 stats with formatted values
- Hit rate and miss rate formatted as `XX.XX%`
- AMAT and total time formatted with `ns` suffix



## Task Breakdown

### Member 1 -- Project Setup + App Shell + Mantine Theme

**Files to own:**
- `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/types.ts`
- `src/assets/style.css`
- `.github/workflows/deploy.yml`

**Tasks:**
- [ ] Scaffold the project: `npm create vite@latest ./ -- --template react-ts`
- [ ] Install Mantine: `npm install @mantine/core @mantine/hooks @tabler/icons-react`
- [ ] Install PostCSS (required by Mantine): `npm install --save-dev postcss postcss-preset-mantine`
- [ ] Create `postcss.config.cjs` with Mantine preset
- [ ] Set up `vite.config.ts` with correct `base` for GitHub Pages:
  ```ts
  export default defineConfig({
    base: '/csarch2-casestudy1-grp1/',
    plugins: [react()],
  })
  ```
- [ ] Create `src/types.ts` with all shared interfaces (see above) -- do this first so other members can import
- [ ] Build `App.tsx` with page layout and all state (`useState` for params, result, currentStep, isPlaying)
- [ ] Wire the `handleRun` function and pass it to `InputPanel`
- [ ] Set up auto-play using `useInterval` from `@mantine/hooks`
- [ ] Set up custom dark theme in `main.tsx` with `MantineProvider`
- [ ] Write global CSS variables and simulation-specific styles in `style.css`
- [ ] Set up Google Fonts (Inter + JetBrains Mono) in `index.html`
- [ ] Add `deploy.yml` for GitHub Actions deployment
- [ ] Enable GitHub Pages in repo settings (source: GitHub Actions)

**CSS Variables:**
```css
:root {
  --bg-primary: #0f1117;
  --bg-secondary: #1a1d27;
  --bg-card: #22263a;
  --text-primary: #e4e6f0;
  --text-secondary: #8b8fa3;
  --accent-blue: #4a9eff;
  --accent-green: #34d399;
  --accent-red: #f87171;
  --accent-orange: #fb923c;
  --border-color: #2d3148;
}

/* Simulation table row highlights */
.hit-row {
  background-color: rgba(52, 211, 153, 0.15) !important;
  transition: background-color 0.3s ease;
}
.miss-row {
  background-color: rgba(251, 146, 60, 0.15) !important;
  transition: background-color 0.3s ease;
}
```



### Member 2 -- Simulation Engine (Core Logic)

**Files to own:**
- `src/logic/simulationEngine.ts`
- `src/logic/utils.ts`

**Tasks:**
- [ ] Import types from `src/types.ts`
- [ ] Implement `runSimulation(sequence, numCacheBlocks, policy)` -- see algorithm above
- [ ] Implement `findVictim(cache, policy)` for LRU and MRU (see above)
- [ ] Implement `makeSnapshot(...)` that deep-copies the cache array before storing it
- [ ] Implement `computeStats(snapshots, hitTime, missPenalty, readPolicy)` -- see above
- [ ] Build the `logEntry` string for each snapshot:
  - Hit: `[Step X] Access block Y -- HIT (Line Z)`
  - Miss, no eviction: `[Step X] Access block Y -- MISS (Loaded into Line Z)`
  - Miss, with eviction: `[Step X] Access block Y -- MISS (Loaded into Line Z, Evicted block W)`
- [ ] Add detailed comments on LRU vs MRU logic for the academic submission
- [ ] In `utils.ts`:
  ```ts
  export const isPowerOfTwo = (n: number): boolean => n > 0 && (n & (n - 1)) === 0;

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
  ```



### Member 3 -- Sequence Generator + Input Panel

**Files to own:**
- `src/logic/sequenceGenerator.ts`
- `src/components/InputPanel.tsx`
- `src/components/SequencePreview.tsx`

**Tasks:**
- [ ] Implement `sequenceGenerator.ts`:
  ```ts
  export function generateSequential(n: number): number[] {
    const half = Array.from({ length: 2 * n }, (_, i) => i);
    return [...half, ...half];
  }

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

  export function generateRandom(): number[] {
    return Array.from({ length: 64 }, () => Math.floor(Math.random() * 1024));
  }

  export function generateSequence(testCase: TestCase, n: number): number[] {
    if (testCase === 'sequential') return generateSequential(n);
    if (testCase === 'mid-repeat') return generateMidRepeat(n);
    return generateRandom();
  }
  ```
- [ ] Build `InputPanel.tsx` using Mantine components:
  - `NumberInput` for block size (min 2, step 1, validate power-of-2)
  - `NumberInput` for cache blocks (min 4, step 1, validate power-of-2)
  - `TextInput` disabled for main memory size
  - `Select` for read policy
  - `NumberInput` for hit time
  - `NumberInput` for miss penalty (auto-update when block size changes using `useEffect`)
  - `Select` for test case
  - `Button` to run simulation (disabled when invalid)
  - Wrap inputs in Mantine `Stack` and `Grid` for layout
- [ ] Build `SequencePreview.tsx`:
  - Accepts `sequence: number[]` as prop
  - Shows `Generated sequence (N accesses): 0, 1, 2, ...` using Mantine `Text` and `Code`
  - Truncated display if very long (show first 30 + "...")



### Member 4 -- Cache Table + Trace Controls

**Files to own:**
- `src/components/CacheTable.tsx`
- `src/components/TraceControls.tsx`

**Tasks:**
- [ ] Build `CacheTable.tsx`:
  - Import `CacheLine` from `src/types.ts`
  - Use Mantine `Table`, `Badge`, `Text`, `Card`, `Title`
  - Table columns: Line #, Valid, Block Tag, Last Used
  - Row highlighting: apply `hit-row` or `miss-row` CSS class to the `highlightIndex` row
  - Show "FA + LRU" or "FA + MRU" label at the top using Mantine `Title`
  - Show the currently accessed block prominently above the table
  - If no simulation has run, show a `Center` + placeholder `Text`

- [ ] Build `TraceControls.tsx`:
  - Import types from `src/types.ts`
  - Use Mantine `Button`, `Group`, `Progress`, `Text`, `ActionIcon`
  - Buttons: "Prev", "Next", "Play / Pause" (shows play icon or pause icon), "Final Snapshot"
  - Disable Prev at step 0 and Next at the last step
  - Progress bar showing percentage through the sequence
  - "Step X / Y" counter label
  - This component only emits events -- auto-play state lives in `App.tsx`



### Member 5 -- Trace Log + Stats Card + README

**Files to own:**
- `src/components/TraceLog.tsx`
- `src/components/StatsCard.tsx`
- `README.md`

**Tasks:**
- [ ] Build `TraceLog.tsx`:
  - Props: `logEntries: string[]`, `currentStep: number`
  - Uses Mantine `ScrollArea` with `h={250}` and `ref` for auto-scroll
  - Renders `logEntries.slice(0, currentStep + 1)` -- one entry per step
  - Use `useEffect` on `currentStep` to scroll to bottom after render
  - Color-code log lines: green for HIT, orange for MISS
  - Use monospace font from Mantine `Code` or custom class

- [ ] Build `StatsCard.tsx`:
  - Props: `stats: SimStats`, `label: string`
  - Use Mantine `Card`, `Stack`, `Group`, `Text`, `Badge`, `Divider`
  - Display all 7 stats with labels and formatted values
  - Use `(hitRate * 100).toFixed(2) + '%'` for rate formatting
  - Use `amat.toFixed(2) + ' ns'` for timing
  - Highlight the "better" stat between LRU and MRU visually (higher hit rate = green badge)

- [ ] Write `README.md` analysis after the app is functional:
  - Project title, group name, group members
  - Machine 6 specifications (all system parameters)
  - Analysis of all 3 test cases comparing LRU vs MRU (use data from the running app)
  - Screenshots for each test case
  - YouTube video link
  - GitHub Pages deployment link



## GitHub Pages Deployment

**`vite.config.ts`:**
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/csarch2-casestudy1-grp1/',
  plugins: [react()],
})
```

**`.github/workflows/deploy.yml`:**
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

Enable GitHub Pages in the repository settings under **Settings > Pages > Source: GitHub Actions**.



## Verification Checklist

### Functional Checks
- [ ] Power-of-2 validation blocks invalid input and shows a Mantine error message
- [ ] All 3 test case sequences match the examples in Specs.md exactly
- [ ] LRU evicts the line with the smallest `lastUsed` value
- [ ] MRU evicts the line with the largest `lastUsed` value
- [ ] Empty cache slots are filled before any eviction happens
- [ ] `hitCount + missCount === totalAccess` (always true)
- [ ] `hitRate + missRate === 1.0` (always true)
- [ ] Switching read policy changes AMAT and total time values
- [ ] Step-by-step trace table state matches the text log at every step
- [ ] "Final Snapshot" jumps to the last step and shows correct cache state and stats
- [ ] Auto-play advances steps and stops at the end

### Known Expected Results (quick sanity check)

For **n=4, Sequential, LRU**:
- Sequence: `0,1,2,3,4,5,6,7, 0,1,2,3,4,5,6,7` (16 accesses)
- Cache holds only 4 blocks, but we access 8 unique blocks
- Every access is a miss: **0 hits, 16 misses, 0% hit rate**

For **any Random test**:
- Total accesses is always **64**
- `hits + misses === 64` always

### Build and Deploy Check
- [ ] `npm run build` completes with no TypeScript errors
- [ ] The `dist/` folder is generated with all assets
- [ ] GitHub Actions workflow completes and the Pages URL loads the app
- [ ] Add the deployment link to the GitHub repo "About / Website" field



## Timeline Suggestion

| Phase | Tasks | Who | Target |
|---|---|---|---|
| Phase 1 | Project scaffold + `types.ts` + engine logic + sequence generators | Members 1, 2, 3 | Day 1 |
| Phase 2 | React components | Members 4, 5 | Day 1-2 |
| Phase 3 | Integration and wiring | All | Day 2 |
| Phase 4 | UI polish and bug fixes | All | Day 3 |
| Phase 5 | Deploy, screenshots, video, README | Member 5 + team | Day 3-4 |

> **Critical path:** Member 1 must create `src/types.ts` first so all other members can import shared types. Member 2 must finish the engine before integration (Phase 3) can begin. Everyone else can work with mock data in the meantime.



## Notes on Academic Requirements

- All source code must be **well-commented** (TypeScript types already help a lot here, but add JSDoc comments on functions in `simulationEngine.ts`).
- The **README.md** is the analysis write-up. It must include a comparison of LRU vs MRU for all three test cases with actual numbers from the app.
- **Screenshots** should go in a `screenshots/` folder in the repo (one per test case, for both LRU and MRU views).
- The **video walkthrough** must be 5-8 minutes on YouTube; the link goes in `README.md`.
- The **deployment link** goes in the GitHub repo "About / Website" field.
