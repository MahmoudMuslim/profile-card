/**
 * @fileoverview Design tokens: typography, spacing, and borderRadius.
 *
 * These are theme-agnostic constants shared by both light and dark modes.
 * Changing a value here updates every component that consumes it.
 */

export const typography = {
  /** Large headings (app title, screen headers). */
  display: { fontSize: 28, fontWeight: "800", letterSpacing: -1 },
  /** Component headings (name, card titles). */
  h1: { fontSize: 24, fontWeight: "800", letterSpacing: -0.5 },
  /** Sub-headings (role, section titles). */
  h2: { fontSize: 20, fontWeight: "700", letterSpacing: -0.5 },
  /** Body text (social link labels, descriptions). */
  body: { fontSize: 15, fontWeight: "500" },
  /** Small captions and hints. */
  caption: { fontSize: 12, fontWeight: "500" },
  /** Tiny labels (status pill). */
  small: { fontSize: 11, fontWeight: "700" },
} as const;

export const spacing = {
  /** Tight gaps (icon-text spacing). */
  xs: 4,
  /** Small gaps (component inner padding). */
  sm: 8,
  /** Medium gaps (standard component padding). */
  md: 16,
  /** Large gaps (section spacing). */
  lg: 24,
  /** Extra large gaps (card inner padding). */
  xl: 32,
  /** Maximum gaps (screen edges, outer card padding). */
  xxl: 40,
} as const;

export const borderRadius = {
  /** Small radius (buttons, pills). */
  sm: 8,
  /** Medium radius (cards, inputs). */
  md: 12,
  /** Large radius (prominent cards). */
  lg: 16,
  /** Extra large radius (main card). */
  xl: 24,
  /** Maximum radius (main card, pill edges). */
  xxl: 32,
  /** Fully circular (avatars, status dots). */
  full: 9999,
} as const;
