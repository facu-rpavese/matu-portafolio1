import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../../utils/motionVariants';
import { experiences } from '../../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <p className="section-label mb-3">Work</p>
          <h2 className="section-title">Experience.</h2>
        </motion.div>

        {/* ── Timeline ────────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col"
        >
          {experiences.map((exp, i) => (
            <ExperienceEntry
              key={exp.id}
              exp={exp}
              isLast={i === experiences.length - 1}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   ExperienceEntry
   ───────────────────────────────────────────────────────────── */
function ExperienceEntry({ exp, isLast }) {
  const { role, company, period, current, tags, bullets } = exp;

  return (
    <motion.div
      variants={staggerItem}
      className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-0 md:gap-10"
    >

      {/* ── Left: timeline spine + period ───────────────────── */}
      <div className="flex md:flex-col items-start gap-3 md:gap-2 mb-4 md:mb-0">

        {/* Period label */}
        <span className="font-sans text-xs text-text-muted tracking-wide shrink-0 pt-1 md:pt-0">
          {period}
        </span>

        {/* Current badge — mobile only shows inline */}
        {current && (
          <span className="
            md:hidden inline-flex items-center gap-1
            font-sans text-[10px] font-medium tracking-wider uppercase
            px-2 py-0.5 rounded-pill
            border border-accent/40 text-accent
          ">
            <span className="w-1 h-1 rounded-full bg-accent inline-block" />
            Now
          </span>
        )}
      </div>

      {/* ── Right: content card ─────────────────────────────── */}
      <div className={`relative pl-6 md:pl-0 ${!isLast ? 'pb-12' : 'pb-0'}`}>

        {/* Vertical timeline line (left side on mobile, hidden on desktop) */}
        {!isLast && (
          <div className="
            md:hidden absolute left-0 top-2 bottom-0
            w-px bg-border-subtle
          " />
        )}

        {/* Timeline node dot */}
        <div className={`
          md:hidden absolute left-[-4px] top-[6px]
          w-2 h-2 rounded-full
          border border-bg-subtle
          ${current ? 'bg-accent' : 'bg-bg-subtle border-text-muted'}
        `} />

        {/* Desktop left border (runs full height of entry) */}
        <div className={`
          hidden md:block absolute left-[-24px] top-0
          ${isLast ? 'h-8' : 'h-full'}
          w-px bg-border-subtle
        `} />
        <div className="
          hidden md:block absolute left-[-28px] top-[8px]
          w-2 h-2 rounded-full border border-bg-surface
          bg-bg-subtle
        " />

        {/* Role + company */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h3 className="font-display text-xl md:text-2xl text-text-primary leading-tight">
            {role}
          </h3>
          {current && (
            <span className="
              hidden md:inline-flex items-center gap-1.5
              font-sans text-[10px] font-medium tracking-wider uppercase
              px-2.5 py-1 rounded-pill
              border border-accent/40 text-accent bg-accent-glow
            ">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Present
            </span>
          )}
        </div>

        <p className="font-sans text-sm text-accent mb-4 tracking-wide">
          {company}
        </p>

        {/* Bullet points */}
        <ul className="flex flex-col gap-2 mb-5">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2 shrink-0 w-1 h-1 rounded-full bg-text-muted" />
              <span className="font-sans text-sm text-text-secondary leading-relaxed">
                {b}
              </span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map(t => (
            <span key={t} className="tag text-[10px] px-2.5 py-0.5">
              {t}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}