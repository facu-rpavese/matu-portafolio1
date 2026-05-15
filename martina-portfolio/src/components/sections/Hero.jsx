import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeUp, fadeIn, staggerContainer, staggerItem } from '../../utils/motionVariants';

// Rotating words that describe Martina's disciplines
const ROTATING_WORDS = [
  'matu te amoo:3',
  'amor de mi vidaa'
  // 'Digital Designer',
  // 'UX/UI Creator',
  // 'Brand Strategist',
  // 'Visual Storyteller',
  // 'Content Creator',
  // 'Advertising Mind',
];

const WORD_INTERVAL = 2800; // ms between word changes

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex(i => (i + 1) % ROTATING_WORDS.length);
    }, WORD_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >

      {/* ── Background layer ──────────────────────────────────── */}
      <HeroBackground />

      {/* ── Main content ──────────────────────────────────────── */}
      <div className="section-container relative z-10 flex flex-col items-center text-center">

        {/* Eyebrow label */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="section-label mb-6"
        >
          Portfolio — Digital Communication
        </motion.p>

        {/* Name — the hero's hero */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25 }}
          className="
            font-display font-light
            text-[clamp(3.5rem,12vw,7.5rem)]
            leading-[1.0] tracking-tight
            text-text-primary
            mb-6
          "
        >
          Martina
          <br />
          <span className="text-accent italic">Maciel.</span>
        </motion.h1>

        {/* Rotating discipline */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="h-8 flex items-center justify-center mb-10"
          aria-live="polite"
          aria-label={`Currently: ${ROTATING_WORDS[wordIndex]}`}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-sans text-base md:text-lg text-text-secondary tracking-wide"
            >
              {ROTATING_WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Short bio line */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.55 }}
          className="
            max-w-[480px] mx-auto
            font-sans text-sm md:text-base
            text-text-muted leading-relaxed
            mb-12
          "
        >
          Graduating in Digital Communication — crafting brand identities,
          visual campaigns, and digital experiences that connect and convert.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <motion.a variants={staggerItem} href="#projects" className="btn-primary">
            View my work
            <ArrowIcon />
          </motion.a>
          <motion.a variants={staggerItem} href="#contact" className="btn-ghost">
            Get in touch
          </motion.a>
        </motion.div>

        {/* Social links row */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.9 }}
          className="flex items-center gap-6 mt-12"
        >
          {[
            { label: 'LinkedIn',  href: 'https://linkedin.com' },
            { label: 'WhatsApp',   href: 'https://wa.me/+541165332722'  },
            { label: 'Instagram', href: 'https://instagram.com/macielmrtna'},
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs tracking-wider uppercase text-text-muted hover:text-accent transition-colors duration-300"
            >
              {label}
            </a>
          ))}
        </motion.div>

      </div>

      {/* ── Scroll hint ───────────────────────────────────────── */}
      <ScrollHint />

    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   Sub-components
   ───────────────────────────────────────────────────────────── */

function HeroBackground() {
  return (
    <>
      {/* Warm radial glow — top center */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        transition={{ duration: 1.4, delay: 0.1 }}
        className="
          pointer-events-none absolute
          top-[-20%] left-1/2 -translate-x-1/2
          w-[700px] h-[700px]
          rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.07)_0%,transparent_70%)]
        "
      />

      {/* Second, smaller accent orb — slightly offset */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="
          pointer-events-none absolute
          top-[15%] right-[10%] md:right-[20%]
          w-[300px] h-[300px]
          rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.05)_0%,transparent_70%)]
        "
      />

      {/* Very subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-text-primary) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-text-primary) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Bottom fade — blends hero into next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-base to-transparent" />
    </>
  );
}

function ScrollHint() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="font-sans text-[10px] tracking-widest uppercase text-text-muted">
        Scroll
      </span>
      {/* Animated bouncing line */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent"
      />
    </motion.div>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="14" height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 7h10M8 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}