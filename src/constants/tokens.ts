// Ported from blogs/src/styles/tokens.css — the same visual identity,
// expressed as plain values instead of CSS custom properties.
export const colors = {
  bg: '#ffffff',
  textPrimary: '#333333',
  textSecondary: '#666666',
  textMuted: '#bbbbbb',

  accent: '#1199ee',
  accentHover: '#0d84c9',
  accentTint: 'rgba(85, 204, 255, 0.23)',

  border: 'rgba(0, 0, 0, 0.08)',
  borderButton: 'rgba(0, 0, 0, 0.12)',

  surfaceTint: '#f7f7f7',
};

export const radii = {
  card: 20,
  button: 8,
  badge: 5,
};

// expo-font family names, set up in src/app/_layout.tsx via useFonts.
export const fonts = {
  inter: 'Inter_400Regular',
  interSemiBold: 'Inter_600SemiBold',
  interBold: 'Inter_700Bold',
  manrope: 'Manrope_400Regular',
  manropeMedium: 'Manrope_500Medium',
  dmSans: 'DMSans_500Medium',
  plexMono: 'IBMPlexMono_500Medium',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};
