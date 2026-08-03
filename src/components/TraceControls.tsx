import { Button, Group, Progress, Text, ActionIcon, Stack } from '@mantine/core';
import {
  IconPlayerPlay,
  IconPlayerPause,
  IconChevronLeft,
  IconChevronRight,
  IconPlayerTrackNextFilled,
} from '@tabler/icons-react';

interface TraceControlsProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
  onJumpToEnd: () => void;
}

export function TraceControls({
  currentStep,
  totalSteps,
  isPlaying,
  onStepChange,
  onTogglePlay,
  onJumpToEnd,
}: TraceControlsProps) {
  const hasSteps = totalSteps > 0;
  const isFirstStep = currentStep <= 0;
  const isLastStep = !hasSteps || currentStep >= totalSteps - 1;

  const progressValue = hasSteps && totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center">
        <Text size="sm" fw={500}>
          Step {hasSteps ? currentStep + 1 : 0} / {totalSteps}
        </Text>

        <Group gap="xs">
          <Button
            variant="default"
            size="xs"
            leftSection={<IconChevronLeft size={16} />}
            disabled={!hasSteps || isFirstStep}
            onClick={() => onStepChange(currentStep - 1)}
          >
            Prev
          </Button>

          <ActionIcon
            variant="filled"
            color="brutBlue"
            size="lg"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            disabled={!hasSteps}
            onClick={onTogglePlay}
          >
            {isPlaying ? <IconPlayerPause size={18} /> : <IconPlayerPlay size={18} />}
          </ActionIcon>

          <Button
            variant="default"
            size="xs"
            rightSection={<IconChevronRight size={16} />}
            disabled={!hasSteps || isLastStep}
            onClick={() => onStepChange(currentStep + 1)}
          >
            Next
          </Button>

          <Button
            variant="outline"
            color="brutCoral"
            size="xs"
            leftSection={<IconPlayerTrackNextFilled size={16} />}
            disabled={!hasSteps || isLastStep}
            onClick={onJumpToEnd}
          >
            Final snapshot
          </Button>
        </Group>
      </Group>

      <Progress value={progressValue} size="xl" radius={0} transitionDuration={200} />
    </Stack>
  );
}