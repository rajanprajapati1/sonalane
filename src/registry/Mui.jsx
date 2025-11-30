
'use client';
import React from 'react'

import { createTheme } from '@mui/material/styles';
import { ThemeProvider, CssBaseline } from '@mui/material';

// --- Constants & Styles ---
const BTN_COLOR = '#F5E6E8'; // The soft pink color from the footer button
const TEXT_BLACK = '#1A1A1A';

export const theme = createTheme({
 palette: {
  mode: 'light',
  background: {
   default: '#F5F7FB',
   paper: '#FFFFFF',
  },
  primary: {
   main: '#F5E6E8',
  },
  text: {
   primary: '#111827',
   secondary: '#6B7280',
  },
  divider: 'rgba(15, 23, 42, 0.06)',
 },
 shape: {
  borderRadius: 12,
 },
 typography: {
  fontFamily:
   'var(--font-poppins), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  button: {
   textTransform: 'none',
   fontWeight: 500,
   letterSpacing: 0,
  },
  h1: { fontWeight: 600 },
  h2: { fontWeight: 600 },
  h3: { fontWeight: 600 },
  h4: { fontWeight: 600 },
  h5: { fontWeight: 600 },
  h6: { fontWeight: 600 },
 },
});

const MuiProvider = ({ children }) => {
 return (
  <ThemeProvider theme={theme}>
   <CssBaseline />
   {children}
  </ThemeProvider>
 )
}

export default MuiProvider