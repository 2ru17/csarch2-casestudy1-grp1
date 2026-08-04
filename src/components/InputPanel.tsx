import { useEffect, useMemo, useState } from 'react';
import { Card, Title, Button, Stack, Grid, NumberInput, TextInput, Select, Tooltip } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';
import type { SimParams } from '../types';
import { validateParams } from '../logic/utils';
import { generateSequence } from '../logic/sequenceGenerator';
import { SequencePreview } from './SequencePreview';

interface InputPanelProps {
  onRun: (params: SimParams) => void;
}

const MAIN_MEMORY_BLOCKS = 1024;

const LabelWithTooltip = ({ label, tooltip }: { label: string; tooltip: string }) => (
  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
    {label}
    <Tooltip label={tooltip} position="top" withArrow multiline w={250}>
      <IconInfoCircle size={14} style={{ cursor: 'help', opacity: 0.7 }} />
    </Tooltip>
  </span>
);

const defaultParams: SimParams = {
  blockSize: 16,
  numCacheBlocks: 16,
  readPolicy: 'non-load-through',
  hitTime: 1,
  missPenalty: 160,
  testCase: 'sequential',
};

export function InputPanel({ onRun }: InputPanelProps) {
  const [params, setParams] = useState<SimParams>(defaultParams);

  // Auto-update miss penalty whenever block size changes (10ns per word transferred)
  useEffect(() => {
    setParams((p) => ({ ...p, missPenalty: 10 * p.blockSize }));
  }, [params.blockSize]);

  const { valid, errors } = validateParams(params);

  const previewSequence = useMemo(
    () => generateSequence(params.testCase, params.numCacheBlocks),
    [params.testCase, params.numCacheBlocks]
  );

  const setField = <K extends keyof SimParams>(key: K, value: SimParams[K]) => {
    setParams((p) => ({ ...p, [key]: value }));
  };

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder>
      <Title order={3} mb="md">System Parameters</Title>

      <Stack gap="md">
        <Grid>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label={<LabelWithTooltip label="Block Size (words)" tooltip="Size of a single cache block/line. Determines how much data is fetched from memory on a cache miss. Must be a power of 2." />}
              min={2}
              step={1}
              value={params.blockSize}
              error={errors.blockSize}
              onChange={(v) => setField('blockSize', Number(v) || 0)}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label={<LabelWithTooltip label="Number of Cache Blocks" tooltip="Total number of blocks the cache can hold. Together with block size, this determines the total cache capacity. Must be a power of 2." />}
              min={4}
              step={1}
              value={params.numCacheBlocks}
              error={errors.numCacheBlocks}
              onChange={(v) => setField('numCacheBlocks', Number(v) || 0)}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput label="Main Memory Size (blocks)" value={MAIN_MEMORY_BLOCKS} disabled />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Select
              label={<LabelWithTooltip label="Read Policy" tooltip="Non-load-through adds hit time to the miss penalty. Load-through forwards data directly to CPU from memory, saving the extra hit time." />}
              data={[
                { value: 'non-load-through', label: 'Non-load-through' },
                { value: 'load-through', label: 'Load-through' },
              ]}
              value={params.readPolicy}
              onChange={(v) => v && setField('readPolicy', v as SimParams['readPolicy'])}
              allowDeselect={false}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label="Cache Hit Time (ns)"
              min={1}
              step={1}
              value={params.hitTime}
              error={errors.hitTime}
              onChange={(v) => setField('hitTime', Number(v) || 0)}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label="Miss Penalty (ns)"
              description="Auto-calculated as 10 x block size"
              min={1}
              step={1}
              value={params.missPenalty}
              error={errors.missPenalty}
              onChange={(v) => setField('missPenalty', Number(v) || 0)}
            />
          </Grid.Col>

          <Grid.Col span={12}>
            <Select
              label={<LabelWithTooltip label="Test Case" tooltip="Sequential: Sweeps up to 2n blocks. Mid-repeat: Contains sub-sequence repetitions. Random: 64 fully random accesses." />}
              data={[
                { value: 'sequential', label: 'Sequential' },
                { value: 'mid-repeat', label: 'Mid-repeat Blocks' },
                { value: 'random', label: 'Random' },
              ]}
              value={params.testCase}
              onChange={(v) => v && setField('testCase', v as SimParams['testCase'])}
              allowDeselect={false}
            />
          </Grid.Col>
        </Grid>

        <SequencePreview sequence={previewSequence} />

        <Button
          onClick={() => onRun(params)}
          disabled={!valid}
          fullWidth
          size="md"
          color="brutTeal.6"
          styles={{ label: { textTransform: 'uppercase', letterSpacing: '0.04em' } }}
        >
          Run Simulation
        </Button>
      </Stack>
    </Card>
  );
}
