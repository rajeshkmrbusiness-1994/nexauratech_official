import type { PointerEvent } from 'react';

/**
 * Updates CSS custom properties (--mx, --my) directly on the hovered card
 * so the radial spotlight follows the pointer with zero React re-renders.
 */
export function handleSpotlightMove(e: PointerEvent<HTMLElement>) {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  target.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
