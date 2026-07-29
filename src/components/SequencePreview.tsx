import { Text } from '@mantine/core';

interface SequencePreviewProps {
  sequence: number[];
}

export function SequencePreview({ sequence }: SequencePreviewProps) {
  // TODO (Member 3): Implement sequence preview with truncation.
  return (
    <Text mt="md" c="dimmed">
      (Member 3: Implement sequence preview here)
    </Text>
  );
}
