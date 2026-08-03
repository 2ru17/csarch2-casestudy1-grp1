import { Card, Title, ScrollArea } from '@mantine/core';
import { useEffect, useRef } from 'react';

interface TraceLogProps {
  logEntries: string[];
  currentStep: number;
}

export function TraceLog({ logEntries, currentStep }: TraceLogProps) {
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({
        top: viewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [currentStep]);

  if (logEntries.length === 0) {
    return (
      <Card shadow="sm" p="md" radius="md" withBorder>
        <Title order={5} mb="xs">Simulation Trace Log</Title>
        <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Run a simulation to see the trace log here
        </div>
      </Card>
    );
  }

  return (
    <Card shadow="sm" p="md" radius="md" withBorder>
      <Title order={5} mb="xs">Simulation Trace Log</Title>
      <ScrollArea viewportRef={viewportRef} h={250} style={{ border: '1px solid var(--border-color)', borderRadius: '4px' }}>
        {logEntries.slice(0, currentStep + 1).map((entry, idx) => (
          <div 
            key={idx} 
            style={{ 
              padding: '4px 12px',
              color: entry.includes('HIT') ? '#34d399' : '#fb923c',
              fontFamily: 'monospace',
              fontSize: '13px',
              borderBottom: '1px solid var(--border-color)',
            }}
          >
            {entry}
          </div>
        ))}
      </ScrollArea>
    </Card>
  );
}