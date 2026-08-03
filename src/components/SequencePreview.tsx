import { Text, Code, Stack } from '@mantine/core';

interface SequencePreviewProps {
  sequence: number[];
}

const MAX_VISIBLE = 30;

export function SequencePreview({ sequence }: SequencePreviewProps) {
  if (sequence.length === 0) {
    return (
      <Text mt="md" c="dimmed" size="sm">
        No sequence generated yet.
      </Text>
    );
  }

  const isTruncated = sequence.length > MAX_VISIBLE;
  const visible = isTruncated ? sequence.slice(0, MAX_VISIBLE) : sequence;
  const preview = visible.join(', ') + (isTruncated ? ', ...' : '');

  return (
    <Stack gap={4} mt="md">
      <Text size="sm" fw={500}>
        Generated sequence ({sequence.length} accesses):
      </Text>
      <Code block>{preview}</Code>
    </Stack>
  );
}
