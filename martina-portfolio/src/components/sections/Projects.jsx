import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../../utils/motionVariants';
import { projects, projectCategories } from '../../data/projects';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p className="section-label mb-3">Selected Work</p>
            <h2 className="section-title">Projects.</h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-sans text-sm text-text-secondary max-w-xs md:text-right leading-relaxed"
          >
            A selection of branding, UX, photography,
            motion, and campaign work.
          </motion.p>
        </div>

        {/* ── Filter tabs ─────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap gap-2 mb-12"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map(cat => (
            <FilterTab
              key={cat}
              label={cat}
              active={cat === activeCategory}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </motion.div>

        {/* ── Project grid ────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-auto"
          >
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── Footer CTA ──────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 flex justify-center"
        >
          <p className="font-sans text-sm text-text-muted text-center">
            More work available on request —{' '}
            <a href="#contact" className="text-accent hover:underline underline-offset-4 transition-all">
              get in touch
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FilterTab
   ───────────────────────────────────────────────────────────── */
function FilterTab({ label, active, onClick }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`
        relative px-4 py-1.5 rounded-pill
        font-sans text-xs font-medium tracking-wide
        border transition-all duration-300
        ${active
          ? 'border-accent text-accent bg-accent-glow'
          : 'border-border-subtle text-text-muted hover:border-text-muted hover:text-text-secondary'
        }
      `}
    >
      {label}
      {/* Active indicator dot */}
      {active && (
        <motion.span
          layoutId="filter-dot"
          className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-accent"
        />
      )}
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────
   ProjectCard
   ───────────────────────────────────────────────────────────── */
function ProjectCard({ project }) {
  const { title, subtitle, category, tags, description, image, accent, accentLight, featured, link } = project;

  const cardClass = `
    group relative flex flex-col overflow-hidden rounded-lg
    border border-border-subtle
    bg-bg-surface
    transition-all duration-500
    hover:border-accent/30
    ${featured ? 'md:col-span-1 lg:col-span-1' : ''}
  `;

  const content = (
    <motion.article
      variants={staggerItem}
      className={cardClass}
    >
      {/* ── Thumbnail ───────────────────────────────────────── */}
      <div className="relative overflow-hidden aspect-[4/3]">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <PlaceholderThumb accent={accent} accentLight={accentLight} title={title} />
        )}

        {/* Category badge */}
        <span
          className="
            absolute top-3 left-3
            font-sans text-[10px] font-medium tracking-widest uppercase
            px-2.5 py-1 rounded-pill
            bg-bg-base/80 backdrop-blur-sm
            text-text-muted
            border border-border-subtle
          "
        >
          {category}
        </span>

        {/* Hover overlay */}
        <div
          className="
            absolute inset-0
            bg-bg-base/70 backdrop-blur-[2px]
            opacity-0 group-hover:opacity-100
            transition-opacity duration-400
            flex items-center justify-center
          "
        >
          <span className="font-sans text-xs text-text-secondary tracking-widest uppercase border-b border-text-muted pb-0.5">
            {link ? 'View project' : 'Case study on request'}
          </span>
        </div>
      </div>

      {/* ── Card body ───────────────────────────────────────── */}
      <div className="flex flex-col gap-3 p-5 flex-1">

        {/* Title + subtitle */}
        <div>
          <h3 className="font-display text-xl text-text-primary leading-snug group-hover:text-accent transition-colors duration-300">
            {title}
          </h3>
          <p className="font-sans text-xs text-text-muted mt-0.5 tracking-wide">
            {subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="font-sans text-sm text-text-secondary leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {tags.map(tag => (
            <span key={tag} className="tag text-[10px] px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>

      </div>
    </motion.article>
  );

  // Wrap in <a> only if a link exists
  return link ? (
    <a href={link} target="_blank" rel="noopener noreferrer" className="contents">
      {content}
    </a>
  ) : content;
}

/* ─────────────────────────────────────────────────────────────
   PlaceholderThumb
   Renders an elegant colored placeholder when no image exists.
   ───────────────────────────────────────────────────────────── */
function PlaceholderThumb({ accent, accentLight, title }) {
  // Derive initials from title (up to 2 words)
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('');

  return (
    <div
      className="w-full h-full flex items-center justify-center select-none"
      style={{ backgroundColor: accent }}
    >
      {/* Large faint initial letters */}
      <span
        className="font-display text-7xl font-light opacity-20 select-none"
        style={{ color: accentLight }}
      >
        {initials}
      </span>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(${accentLight} 1px, transparent 1px),
            linear-gradient(90deg, ${accentLight} 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
}