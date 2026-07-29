import { Stack, Text, Center } from '@mantine/core';

interface TraceControlsProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
  onJumpToEnd: () => void;
}

export function TraceControls(props: TraceControlsProps) {
  // TODO (Member 4): Implement the trace controls (Prev, Next, Play/Pause)
  return (
    <Stack gap="sm">
      <Center p="md">
        <Text c="dimmed">(Member 4: Implement TraceControls here)</Text>
      </Center>
    </Stack>
  );
}
