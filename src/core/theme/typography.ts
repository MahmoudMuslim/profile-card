export const typography = {
  display: { fontSize: 28, fontWeight: "800", letterSpacing: -1 },
  h1: { fontSize: 24, fontWeight: "800", letterSpacing: -0.5 },
  h2: { fontSize: 20, fontWeight: "700", letterSpacing: -0.5 },
  body: { fontSize: 15, fontWeight: "500" },
  caption: { fontSize: 12, fontWeight: "500" },
  small: { fontSize: 11, fontWeight: "700" },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  full: 9999,
} as const;
