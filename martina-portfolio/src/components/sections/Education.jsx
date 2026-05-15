import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../../utils/motionVariants';
import { education } from '../../data/education';

export default function Education() {
  return (
    <section id="education" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <p className="section-label mb-3">Formation</p>
          <h2 className="section-title">Education.</h2>
        </motion.div>

        {/* ── Education cards grid ────────────────────────────── */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {education.map(item => (
            <EducationCard key={item.id} item={item} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   EducationCard
   ───────────────────────────────────────────────────────────── */
function EducationCard({ item }) {
  const { degree, institution, period, current, description, highlights } = item;

  return (
    <motion.div
      variants={staggerItem}
      className="
        group relative flex flex-col gap-4 p-6
        rounded-lg border border-border-subtle
        bg-bg-surface
        hover:border-accent/30
        transition-all duration-400
      "
    >
      {/* Top row: period + current badge */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-sans text-xs text-text-muted tracking-wide">
          {period}
        </span>
        {current && (
          <span className="
            inline-flex items-center gap-1.5
            font-sans text-[10px] font-medium tracking-wider uppercase
            px-2 py-0.5 rounded-pill
            border border-accent/40 text-accent bg-accent-glow
          ">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Current
          </span>
        )}
      </div>

      {/* Degree title */}
      <div>
        <h3 className="
          font-display text-xl text-text-primary leading-snug
          group-hover:text-accent transition-colors duration-300
        ">
          {degree}
        </h3>
        <p className="font-sans text-sm text-accent mt-1 tracking-wide">
          {institution}
        </p>
      </div>

      {/* Description */}
      <p className="font-sans text-sm text-text-secondary leading-relaxed">
        {description}
      </p>

      {/* Highlights */}
      {highlights.length > 0 && (
        <ul className="flex flex-col gap-1.5 pt-1 border-t border-border-subtle mt-auto">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-[7px] shrink-0 w-1 h-1 rounded-full bg-accent opacity-60" />
              <span className="font-sans text-xs text-text-muted leading-relaxed">
                {h}
              </span>
            </li>
          ))}
        </ul>
      )}

    </motion.div>
  );
}