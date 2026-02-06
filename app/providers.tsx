'use client'

import React from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

const theme = createTheme({
  palette: {
    primary: {
      main: '#7BAE8C',
    },
    secondary: {
      main: '#8B6F4E',
    },
  },
  typography: {
    fontFamily: 'var(--font-poppins), sans-serif',
    h1: {
      fontFamily: 'var(--font-montserrat), sans-serif',
    },
    h2: {
      fontFamily: 'var(--font-montserrat), sans-serif',
    },
    h3: {
      fontFamily: 'var(--font-montserrat), sans-serif',
    },
    h4: {
      fontFamily: 'var(--font-montserrat), sans-serif',
    },
    h5: {
      fontFamily: 'var(--font-montserrat), sans-serif',
    },
    h6: {
      fontFamily: 'var(--font-montserrat), sans-serif',
    },
  },
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
