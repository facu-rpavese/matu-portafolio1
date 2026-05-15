// ─────────────────────────────────────────────────────────────
// Shared Framer Motion variants
// Import and use with <motion.div variants={fadeUp} ...>
// ─────────────────────────────────────────────────────────────

// Shared easing — matches the tailwind config
const ease = [0.25, 0.1, 0.25, 1];
const easeSoft = [0.16, 1, 0.3, 1];

// ─── Fade up (default scroll reveal) ─────────────────────────
// Used for: section titles, body text, most elements
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

// ─── Fade in (no movement) ────────────────────────────────────
// Used for: images, full-section backgrounds, overlays
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease },
  },
};

// ─── Fade up — slow (for hero elements) ──────────────────────
export const fadeUpSlow = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeSoft },
  },
};

// ─── Stagger container ────────────────────────────────────────
// Wrap a list in this; children use fadeUp or any child variant.
// staggerDelay: controls time between each child appearing.
export const staggerContainer = (staggerDelay = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
});

// ─── Stagger item (child of staggerContainer) ─────────────────
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

// ─── Slide in from left ───────────────────────────────────────
// Used for: about section image, experience timeline entries
export const slideLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeSoft },
  },
};

// ─── Slide in from right ──────────────────────────────────────
export const slideRight = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeSoft },
  },
};

// ─── Scale up (for cards, project thumbnails) ─────────────────
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeSoft },
  },
};

// ─── Shared viewport settings ─────────────────────────────────
// Always use these with whileInView — triggers once, no replay.
export const viewportOnce = { once: true, margin: '0px 0px -80px 0px' };