import { motion } from 'framer-motion';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../../utils/motionVariants';
import { skillCategories, skillsIntro } from '../../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Section header ──────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p className="section-label mb-3">Skills & Tools</p>
            <h2 className="section-title">{skillsIntro.headline}</h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-sans text-sm text-text-secondary max-w-xs md:text-right leading-relaxed"
          >
            {skillsIntro.body}
          </motion.p>

        </div>

        {/* ── Skill categories ────────────────────────────────── */}
        <div className="flex flex-col divide-y divide-border-subtle">
          {skillCategories.map((cat, i) => (
            <SkillRow key={cat.id} category={cat} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkillRow — one category label + its tag cloud
   ───────────────────────────────────────────────────────────── */
function SkillRow({ category, index }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay: index * 0.05 }}
      className="
        grid grid-cols-1 md:grid-cols-[200px_1fr]
        gap-4 md:gap-10
        py-8
      "
    >

      {/* Category label */}
      <div className="flex items-start gap-2 pt-1">
        {/* Gold accent dot */}
        <span
          className="mt-[6px] shrink-0 w-1.5 h-1.5 rounded-full bg-accent opacity-80"
          aria-hidden="true"
        />
        <span className="font-sans text-sm font-medium text-text-secondary tracking-wide">
          {category.category}
        </span>
      </div>

      {/* Skill tags — staggered */}
      <motion.div
        variants={staggerContainer(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-wrap gap-2"
      >
        {category.skills.map(skill => (
          <motion.span
            key={skill}
            variants={staggerItem}
            className="tag"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>

    </motion.div>
  );
}