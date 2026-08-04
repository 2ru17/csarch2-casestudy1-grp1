import { useState } from 'react';
import { Container, Grid, Title, Stack, Text, Paper } from '@mantine/core';
import { useInterval } from '@mantine/hooks';

import { InputPanel } from './components/InputPanel';
import { CacheTable } from './components/CacheTable';
import { TraceControls } from './components/TraceControls';
import { TraceLog } from './components/TraceLog';
import { StatsCard } from './components/StatsCard';

import type { SimParams, SimulationResult } from './types';
import { generateSequence } from './logic/sequenceGenerator';
import { runSimulation, computeStats } from './logic/simulationEngine';

function App() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play interval using Mantine hook
  const { start, stop } = useInterval(() => {
    setCurrentStep((s) => {
      const totalSteps = result?.sequence.length ?? 0;
      if (s >= totalSteps - 1) {
        setIsPlaying(false);
        stop();
        return s;
      }
      return s + 1;
    });
  }, 500);

  // Sync isPlaying state with the interval
  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stop();
    } else {
      setIsPlaying(true);
      start();
    }
  };

  const handleRun = (p: SimParams) => {
    // 1. Generate memory access sequence
    const seq = generateSequence(p.testCase, p.numCacheBlocks);
    
    // 2. Run simulation for both policies
    const lruSnaps = runSimulation(seq, p.numCacheBlocks, 'LRU');
    const mruSnaps = runSimulation(seq, p.numCacheBlocks, 'MRU');
    
    // 3. Compute stats
    const lruStats = computeStats(lruSnaps, p.hitTime, p.missPenalty, p.readPolicy);
    const mruStats = computeStats(mruSnaps, p.hitTime, p.missPenalty, p.readPolicy);
    
    // 4. Update state
    setResult({
      lruSnapshots: lruSnaps,
      mruSnapshots: mruSnaps,
      lruStats,
      mruStats,
      sequence: seq,
    });
    
    // 5. Reset trace controls
    setCurrentStep(0);
    setIsPlaying(false);
    stop();
  };

  const lruCurrentSnap = result?.lruSnapshots[currentStep];
  const mruCurrentSnap = result?.mruSnapshots[currentStep];
  
  // Combine logs for TraceLog display (just using LRU logs as they describe the access block which is same for both)
  // Or better, we can show just the access block string
  const logEntries = result?.lruSnapshots.map((snap, i) => {
    const lru = snap;
    const mru = result.mruSnapshots[i];
    return `[Step ${i + 1}] Access Block ${snap.accessBlock} | LRU: ${lru.isHit ? 'HIT' : 'MISS'} | MRU: ${mru.isHit ? 'HIT' : 'MISS'}`;
  }) || [];

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Paper shadow="xs" p="md" radius="md" withBorder>
          <Title order={1}>CSARCH2 Cache Memory Simulator</Title>
          <Text c="dimmed" mt="xs">
            Machine 6: Fully Associative (FA) + LRU vs. Fully Associative (FA) + MRU
          </Text>
          <Text c="dimmed" size="sm">By: Group 1</Text>
        </Paper>

        {/* Top: Inputs */}
        <InputPanel onRun={handleRun} />

        {/* Empty State */}
        {!result && (
          <Paper shadow="sm" p="xl" radius="md" withBorder style={{ textAlign: 'center' }}>
            <Title order={3} mb="sm">Ready to Simulate</Title>
            <Text c="dimmed">Configure your system parameters above and click "Run Simulation" to see the cache trace and statistics.</Text>
          </Paper>
        )}

        {/* Middle: Simulation View (only show if we have run the simulation) */}
        {result && (
          <Paper shadow="sm" p="lg" radius="md" withBorder>
            <Title order={3} mb="lg">Simulation Trace</Title>
            
            <Grid mb="lg">
              <Grid.Col span={{ base: 12, lg: 6 }}>
                <CacheTable 
                  label="FA + LRU" 
                  cacheState={lruCurrentSnap?.cacheSnapshot} 
                  highlightIndex={lruCurrentSnap?.hitIndex !== -1 ? lruCurrentSnap?.hitIndex! : lruCurrentSnap?.replacedIndex!}
                  isHit={lruCurrentSnap?.isHit || false}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, lg: 6 }}>
                <CacheTable 
                  label="FA + MRU" 
                  cacheState={mruCurrentSnap?.cacheSnapshot} 
                  highlightIndex={mruCurrentSnap?.hitIndex !== -1 ? mruCurrentSnap?.hitIndex! : mruCurrentSnap?.replacedIndex!}
                  isHit={mruCurrentSnap?.isHit || false}
                />
              </Grid.Col>
            </Grid>

            <TraceControls 
              currentStep={currentStep}
              totalSteps={result.sequence.length}
              isPlaying={isPlaying}
              onStepChange={setCurrentStep}
              onTogglePlay={togglePlay}
              onJumpToEnd={() => {
                setCurrentStep(result.sequence.length - 1);
                setIsPlaying(false);
                stop();
              }}
            />

            <Stack mt="md">
              <TraceLog logEntries={logEntries} currentStep={currentStep} />
            </Stack>
          </Paper>
        )}

        {/* Bottom: Statistics */}
        {result && (
          <Grid>
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <StatsCard 
                label="FA + LRU" 
                stats={result.lruStats} 
                isBetter={result.lruStats.hitRate > result.mruStats.hitRate}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <StatsCard 
                label="FA + MRU" 
                stats={result.mruStats} 
                isBetter={result.mruStats.hitRate > result.lruStats.hitRate}
              />
            </Grid.Col>
          </Grid>
        )}
      </Stack>
    </Container>
  );
}

export default App;