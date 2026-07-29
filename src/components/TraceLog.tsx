import { Card, Title, Center, Text } from '@mantine/core';

interface TraceLogProps {
  logEntries: string[];
  currentStep: number;
}

export function TraceLog({ logEntries, currentStep }: TraceLogProps) {
  // TODO (Member 5): Implement the scrollable trace log.
  
  if (logEntries.length === 0) return null;

  return (
    <Card shadow="sm" p="md" radius="md" withBorder>
      <Title order={5} mb="xs">Simulation Trace Log</Title>
      <Center h={100}>
        <Text c="dimmed">(Member 5: Implement TraceLog here)</Text>
      </Center>
    </Card>
  );
}
