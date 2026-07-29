import { Card, Title, Center, Text } from '@mantine/core';
import type { CacheLine } from '../types';

interface CacheTableProps {
  label: string;
  cacheState: CacheLine[] | undefined;
  highlightIndex: number;
  isHit: boolean;
}

export function CacheTable({ label, cacheState, highlightIndex, isHit }: CacheTableProps) {
  // TODO (Member 4): Render the table of cache lines and highlight the active row.

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
      <Title order={4} mb="md">{label}</Title>
      <Center h={200}>
        <Text c="dimmed">(Member 4: Implement CacheTable here)</Text>
      </Center>
    </Card>
  );
}
