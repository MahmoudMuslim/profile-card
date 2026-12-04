/**
 * @fileoverview Barrel for the liquid glass styles.
 *
 * The factory lives in `useGlassStyles.ts` and is composed from:
 * - `primitives.ts` (responsive + RTL values),
 * - `card.styles.ts` (card shell and header text),
 * - `avatar.styles.ts` (avatar layers + online status),
 * - `control.styles.ts` (buttons and radio groups).
 *
 * Kept as a stable import path so components can keep importing from
 * `styles/ProfileCard.style.ts`.
 */

export { useGlassStyles } from "./useGlassStyles.ts";
export type { GlassStyles } from "./useGlassStyles.ts";
export type { StyleContext } from "./primitives.ts";
