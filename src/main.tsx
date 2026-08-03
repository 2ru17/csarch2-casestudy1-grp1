import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider, createTheme } from '@mantine/core';
import App from './App';

import '@mantine/core/styles.css';
import './assets/style.css';

// Neo-brutalist token layer: paper-beige surface, thick black strokes,
// solid accent blocks, squared corners, hard offset shadows (no blur),
// and a bold type scale — matching the reference sheet literally.
const HARD_SHADOW = '4px 4px 0px 0px var(--stroke, #000000)';

const theme = createTheme({
  primaryColor: 'brutTeal',
  primaryShade: 6,
  autoContrast: true,
  fontFamily: 'Space Mono, JetBrains Mono, Fira Code, monospace',
  fontFamilyMonospace: 'Space Mono, JetBrains Mono, Fira Code, monospace',
  defaultRadius: 0,
  radius: {
    xs: '0px',
    sm: '0px',
    md: '0px',
    lg: '0px',
    xl: '0px',
  },
  colors: {
    brutTeal: ['#e2eeee', '#c5dcdd', '#a8cbcc', '#8bb9bb', '#6ea8aa', '#509799', '#3D8B8E', '#347679', '#2b6163', '#224c4e'],
    brutCoral: ['#f9e5e5', '#f4cbca', '#eeb2b0', '#e89895', '#e37e7b', '#dd6461', '#D9534F', '#b84743', '#983a37', '#772e2b'],
    brutYellow: ['#f9f1e3', '#f4e4c6', '#eed6aa', '#e8c88d', '#e3bb71', '#ddad54', '#D9A441', '#b88b37', '#98732e', '#775a24'],
    brutBlue: ['#e1e9f2', '#c4d4e4', '#a6bed7', '#89a8c9', '#6b92bc', '#4e7dae', '#3A6EA5', '#315e8c', '#294d74', '#203d5b'],
    brutPink: ['#f6e7eb', '#edcfd7', '#e4b7c3', '#dca0af', '#d3889b', '#ca7087', '#C4607A', '#a75268', '#894355', '#6c3543'],
  },
  spacing: {
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  shadows: {
    xs: HARD_SHADOW,
    sm: HARD_SHADOW,
    md: HARD_SHADOW,
    lg: HARD_SHADOW,
    xl: HARD_SHADOW,
  },
  headings: {
    fontWeight: '700',
    sizes: {
      h1: { fontSize: '40px', lineHeight: '1.1' },
      h2: { fontSize: '24px', lineHeight: '1.2' },
      h3: { fontSize: '24px', lineHeight: '1.2' },
      h4: { fontSize: '18px', lineHeight: '1.3' },
      h5: { fontSize: '15px', lineHeight: '1.3' },
      h6: { fontSize: '14px', lineHeight: '1.3' },
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <App />
    </MantineProvider>
  </React.StrictMode>
);
