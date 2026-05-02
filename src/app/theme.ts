'use client';

import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb', // text-blue-600
    },
    secondary: {
      main: '#475569', // darker secondary text
    },
    background: {
      default: '#f8fafc', // cleaner, lighter background
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a', // stronger primary text
      secondary: '#475569', // stronger secondary text
    },
    grey: {
      100: '#f1f5f9',
      200: '#e2e8f0',
      800: '#1e293b',
      900: '#0f172a',
    }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '36px',
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 600,
      fontSize: '24px',
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '20px',
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '16px',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '14px',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 4, // reduced further
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4, 
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(0, 0, 0, 0.12)', // higher contrast border
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)', // subtle default shadow
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: 'rgba(37, 99, 235, 0.4)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          },
        },
      },
    },
  },
});
