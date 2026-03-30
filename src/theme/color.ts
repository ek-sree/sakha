export const COLORS = {
  light: {
    background: '#F2EDE4',   // warm cream
    surface:    '#E8E2D9',   // slightly darker cream
    circle:     '#DDD8CF',   // decorative circle tint
    primary:    '#141414',   // near-black (button bg, title)
    textPrimary:'#141414',
    textSecondary: '#6E6A7C',
    textInverse:   '#F2EDE4',
    buttonBg:   '#141414',
    buttonText: '#FFFFFF',
    link:       '#141414',
    error:      '#E76161',
    success: '#22C55E', // green-500
    verifyDark: '#166534', // green-900
    transparentCard: 'rgba(0,0,0,0.05)',
    warning: '#ebcf53', // yellow-400
  },
  dark: {
    background: '#1A1A1A',
    surface:    '#242424',
    circle:     '#2F2F2F',
    primary:    '#F2EDE4',
    textPrimary:'#F2EDE4',
    textSecondary: '#A09DAB',
    textInverse:   '#1A1A1A',
    buttonBg:   '#F2EDE4',
    buttonText: '#141414',
    link:       '#F2EDE4',
    success: '#22C55E', // green-500
    verifyDark: '#166534', // green-900
    error:      '#E76161',
    transparentCard: 'rgba(255,255,255,0.05)',
    warning: '#ebcf53', // yellow-400
  },
} as const;

export type ThemeColors = typeof COLORS.light;
