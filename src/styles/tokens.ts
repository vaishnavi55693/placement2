/**
 * KodNest Premium Build System - Design Tokens
 * 
 * Design Philosophy: Calm, Intentional, Coherent, Confident
 * Maximum 4 colors across entire system
 */

export const tokens = {
  colors: {
    background: '#F7F6F3',
    text: {
      primary: '#111111',
      secondary: '#555555',
      muted: '#888888',
    },
    accent: '#8B0000',
    success: '#4A6741',
    warning: '#9A7B4F',
    border: '#E0DED9',
    borderLight: '#ECEAE5',
  },

  typography: {
    fontFamily: {
      serif: "'Instrument Serif', Georgia, serif",
      sans: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    },
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '24px',
      '2xl': '32px',
      '3xl': '40px',
      '4xl': '48px',
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.6,
      relaxed: 1.8,
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
    },
  },

  spacing: {
    xs: '8px',
    sm: '16px',
    md: '24px',
    lg: '40px',
    xl: '64px',
  },

  layout: {
    maxTextWidth: '720px',
    workspaceWidth: '70%',
    sidebarWidth: '30%',
  },

  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },

  transitions: {
    fast: '150ms ease-in-out',
    normal: '200ms ease-in-out',
  },
} as const;

export type Tokens = typeof tokens;
