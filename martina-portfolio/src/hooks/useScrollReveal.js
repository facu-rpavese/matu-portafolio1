import { useEffect } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * useScrollReveal
 * Returns a ref and a boolean `isVisible`.
 * Triggers once when the element enters the viewport.
 *
 * @param {object} options
 * @param {string} options.margin   - Viewport margin before trigger (default: '-80px')
 * @param {number} options.amount  - Fraction of element visible to trigger (default: 0.1)
 *
 * Usage:
 *   const { ref, isVisible } = useScrollReveal();
 *   <div ref={ref} style={{ opacity: isVisible ? 1 : 0 }}>...</div>
 */
export function useScrollReveal ({ margin = '-80px', amount = 0.1 } = {}) {
  const ref = useRef(null);
  const isVisible = useInView(ref, {
    once: true,
    margin: `0px 0px ${margin} 0px`,
    amount,
  });

  return { ref, isVisible };
}