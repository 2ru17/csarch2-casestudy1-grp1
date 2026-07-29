import { Card, Title, Center, Text } from '@mantine/core';
import type { SimStats } from '../types';

interface StatsCardProps {
  label: string;
  stats: SimStats | undefined;
}

export function StatsCard({ label, stats }: StatsCardProps) {
  // TODO (Member 5): Implement the statistics card display.
  
  if (!stats) {
    return (
      <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
        <Title order={4} mb="md">{label} Statistics</Title>
        <Text c="dimmed" ta="center" mt="xl">No data yet</Text>
      </Card>
    );
  }

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
      <Title order={4} mb="md">{label} Statistics</Title>
      <Center h={150}>
        <Text c="dimmed">(Member 5: Implement StatsCard here)</Text>
      </Center>
    </Card>
  );
}
