import { Card, Title, Text, Button } from '@mantine/core';
import type { SimParams } from '../types';

interface InputPanelProps {
  onRun: (params: SimParams) => void;
}

export function InputPanel({ onRun }: InputPanelProps) {
  // TODO (Member 3): Build the input form using Mantine components.
  // This is a placeholder so the app runs.

  const dummyRun = () => {
    onRun({
      blockSize: 16,
      numCacheBlocks: 16,
      readPolicy: 'non-load-through',
      hitTime: 1,
      missPenalty: 160,
      testCase: 'sequential',
    });
  };

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder>
      <Title order={3} mb="md">System Parameters</Title>
      <Text c="dimmed" mb="md">
        (Member 3: Implement form inputs here)
      </Text>
      <Button onClick={dummyRun}>Run Dummy Simulation</Button>
    </Card>
  );
}
