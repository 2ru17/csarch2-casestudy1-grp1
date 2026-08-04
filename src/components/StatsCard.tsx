import { Card, Text, Group, Badge, Divider, Stack, Title } from '@mantine/core';
import type { SimStats } from '../types';

interface StatsCardProps {
  label: string;
  stats: SimStats | undefined;
  isBetter?: boolean;
}

export function StatsCard({ label, stats, isBetter }: StatsCardProps) {
  if (!stats) {
    return (
      <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
        <Title order={4} mb="md">{label} Statistics</Title>
        <Text c="dimmed" ta="center" mt="xl">No data yet</Text>
      </Card>
    );
  }

  const hitRatePercent = (stats.hitRate * 100).toFixed(2);
  const missRatePercent = (stats.missRate * 100).toFixed(2);

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
      <Group justify="space-between" mb="md">
        <Title order={4}>{label} Statistics</Title>
        {isBetter && <Badge color="brutYellow.6" size="lg" c="black">Better Hit Rate</Badge>}
      </Group>

      <Divider mb="md" />

      <Stack gap="xs">
        <Group justify="space-between">
          <Text size="sm" c="dimmed">Total Accesses</Text>
          <Text size="sm" fw={500}>{stats.totalAccess}</Text>
        </Group>
        
        <Group justify="space-between">
          <Text size="sm" c="dimmed">Hits</Text>
          <Text size="sm" fw={500} c="green">{stats.hitCount}</Text>
        </Group>
        
        <Group justify="space-between">
          <Text size="sm" c="dimmed">Misses</Text>
          <Text size="sm" fw={500} c="orange">{stats.missCount}</Text>
        </Group>
        
        <Divider />

        <Group justify="space-between">
          <Text size="sm" c="dimmed">Hit Rate</Text>
          <Text size="sm" fw={500} c={stats.hitRate > 0.5 ? 'green' : 'yellow'}>
            {hitRatePercent}%
          </Text>
        </Group>
        
        <Group justify="space-between">
          <Text size="sm" c="dimmed">Miss Rate</Text>
          <Text size="sm" fw={500}>{missRatePercent}%</Text>
        </Group>
        
        <Divider />

        <Group justify="space-between">
          <Text size="sm" c="dimmed">AMAT</Text>
          <Text size="sm" fw={500}>{stats.amat.toFixed(2)} ns</Text>
        </Group>
        
        <Group justify="space-between">
          <Text size="sm" c="dimmed">Total Time</Text>
          <Text size="sm" fw={500}>{stats.totalTime.toFixed(2)} ns</Text>
        </Group>
      </Stack>
    </Card>
  );
}