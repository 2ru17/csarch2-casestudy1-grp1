import { Card, Title, Center, Text, Table, Badge, Group } from '@mantine/core';
import type { CacheLine } from '../types';

interface CacheTableProps {
  label: string;
  cacheState: CacheLine[] | undefined;
  highlightIndex: number;
  isHit: boolean;
}

export function CacheTable({ label, cacheState, highlightIndex, isHit }: CacheTableProps) {
  if (!cacheState || cacheState.length === 0) {
    return (
      <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
        <Title order={4} mb="md">{label}</Title>
        <Center h={200}>
          <Text c="dimmed">Run a simulation to see the cache state.</Text>
        </Center>
      </Card>
    );
  }

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder h="100%">
      <Group justify="space-between" mb="md">
        <Title order={4}>{label}</Title>
      </Group>

      <Table striped highlightOnHover withTableBorder withColumnBorders>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Line #</Table.Th>
            <Table.Th>Valid</Table.Th>
            <Table.Th>Block tag</Table.Th>
            <Table.Th>Last used</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {cacheState.map((line, idx) => {
            const isAffected = idx === highlightIndex;
            const rowClass = isAffected ? (isHit ? 'hit-row' : 'miss-row') : undefined;

            return (
              <Table.Tr key={idx} className={rowClass}>
                <Table.Td>{idx}</Table.Td>
                <Table.Td>
                  <Badge
                    color={line.valid ? 'brutTeal' : 'brutPink'}
                    variant={line.valid ? 'filled' : 'outline'}
                    autoContrast
                    size="sm"
                  >
                    {line.valid ? 'Yes' : 'No'}
                  </Badge>
                </Table.Td>
                <Table.Td>{line.valid ? line.tag : '—'}</Table.Td>
                <Table.Td>{line.valid ? line.lastUsed : '—'}</Table.Td>
              </Table.Tr>
            );
          })}
        </Table.Tbody>
      </Table>
    </Card>
  );
}