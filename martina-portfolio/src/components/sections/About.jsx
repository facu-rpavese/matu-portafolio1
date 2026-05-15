import { motion } from 'framer-motion';
import {
  fadeUp, fadeIn, slideLeft, slideRight,
  staggerContainer, staggerItem,
  viewportOnce,
} from '../../utils/motionVariants';
import { aboutData } from '../../data/about';

export default function About() {
  const { headline, paragraphs, traits, stats, image } = aboutData;

  return (
    <section id="about" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16 md:mb-20"
        >
          <p className="section-label mb-3">About</p>
          <h2 className="section-title max-w-copy">
            A creative mind<br />
            <span className="text-text-secondary font-light italic">with a strategic heart.</span>
          </h2>
        </motion.div>

        {/* ── Two-column layout ───────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── Left — Image ────────────────────────────────── */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative"
          >
            <ImageBlock image={image} />
          </motion.div>

          {/* ── Right — Text content ────────────────────────── */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-8"
          >

            {/* Headline */}
            <h3 className="font-display text-2xl md:text-3xl text-text-primary leading-snug">
              {headline}
            </h3>

            {/* Body paragraphs */}
            <div className="flex flex-col gap-4">
              {paragraphs.map((p, i) => (
                <p key={i} className="font-sans text-sm md:text-base text-text-secondary leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Traits */}
            <motion.div
              variants={staggerContainer(0.07)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-wrap gap-2 pt-2"
            >
              {traits.map(({ label }) => (
                <motion.span key={label} variants={staggerItem} className="tag">
                  {label}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="pt-2"
            >
              <a href="#contact" className="btn-ghost inline-flex">
                Let's work together
                <ArrowIcon />
              </a>
            </motion.div>

          </motion.div>
        </div>

        {/* ── Stats row ───────────────────────────────────────── */}
        <StatsRow stats={stats} />

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   Sub-components
   ───────────────────────────────────────────────────────────── */

function ImageBlock({ image }) {
  const hasImage = image?.src;

  return (
    <div className="relative aspect-[4/5] w-full max-w-sm mx-auto md:mx-0 rounded-lg overflow-hidden bg-bg-surface">

      {hasImage ? (
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        /* Placeholder shown until a real photo is provided */
        <PlaceholderImage />
      )}

      {/* Accent corner frame — top-left decorative detail */}
      <div
        className="
          pointer-events-none absolute top-4 left-4
          w-12 h-12
          border-t border-l border-accent opacity-60
          rounded-tl-sm
        "
      />
      {/* Accent corner frame — bottom-right */}
      <div
        className="
          pointer-events-none absolute bottom-4 right-4
          w-12 h-12
          border-b border-r border-accent opacity-60
          rounded-br-sm
        "
      />
    </div>
  );
}

function PlaceholderImage() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-bg-surface">
      {/* Simple monogram placeholder */}
      <span
        className="
          font-display text-6xl font-light text-text-muted
          select-none
        "
      >
        M.
      </span>
      <span className="font-sans text-xs text-text-muted tracking-widest uppercase">
        Photo coming soon
      </span>
    </div>
  );
}

function StatsRow({ stats }) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="
        grid grid-cols-2 md:grid-cols-4
        gap-px mt-20
        border border-border-subtle rounded-lg overflow-hidden
      "
    >
      {stats.map(({ value, label }) => (
        <motion.div
          key={label}
          variants={staggerItem}
          className="
            group flex flex-col items-center justify-center
            gap-1 py-8 px-4
            bg-bg-surface
            hover:bg-bg-subtle
            transition-colors duration-300
          "
        >
          <span
            className="
              font-display text-4xl md:text-5xl font-light
              text-accent leading-none
              group-hover:scale-105 transition-transform duration-300
            "
          >
            {value}
          </span>
          <span
            className="
              font-sans text-xs text-text-muted text-center
              tracking-wide whitespace-pre-line leading-relaxed
            "
          >
            {label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 14 14"
      fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 7h10M8 3l4 4-4 4"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}