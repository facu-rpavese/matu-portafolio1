import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../../utils/motionVariants';

// Update these to match Martina's real details
const CV_FILE   = '/CV-Martina-Maciel.pdf';
const CV_NAME   = 'CV-Martina-Maciel.pdf';

const HIGHLIGHTS = [
  { value: 'PDF',    label: 'Format'   },
  { value: 'EN/ES',  label: 'Language' },
  { value: '2025',   label: 'Updated'  },
  { value: '1 page', label: 'Length'   },
];

export default function Resume() {
  return (
    <section id="resume" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Editorial banner ────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="
            relative overflow-hidden
            rounded-xl border border-border-subtle
            bg-bg-surface
            px-8 py-14 md:px-16 md:py-20
          "
        >

          {/* Background decorative glow */}
          <div className="
            pointer-events-none absolute -top-20 -right-20
            w-80 h-80 rounded-full
            bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.08)_0%,transparent_70%)]
          " />
          <div className="
            pointer-events-none absolute -bottom-10 -left-10
            w-60 h-60 rounded-full
            bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.04)_0%,transparent_70%)]
          " />

          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-10">

            {/* Left — text */}
            <div className="flex flex-col gap-4 max-w-lg">
              <p className="section-label">Résumé</p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-text-primary leading-tight">
                Let's make it<br />
                <span className="italic text-accent">official.</span>
              </h2>
              <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-sm">
                Download my CV for a full overview of my experience,
                skills, education, and tools — ready to share with your team.
              </p>
            </div>

            {/* Right — download block */}
            <div className="flex flex-col items-start md:items-end gap-6">

              {/* CV metadata pills */}
              <motion.div
                variants={staggerContainer(0.08)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex flex-wrap gap-2"
              >
                {HIGHLIGHTS.map(({ value, label }) => (
                  <motion.div
                    key={label}
                    variants={staggerItem}
                    className="
                      flex flex-col items-center
                      px-4 py-2 rounded-md
                      border border-border-subtle bg-bg-subtle
                      min-w-[64px]
                    "
                  >
                    <span className="font-sans text-sm font-medium text-text-primary">
                      {value}
                    </span>
                    <span className="font-sans text-[10px] text-text-muted tracking-wide uppercase">
                      {label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Download button */}
              <a
                href={CV_FILE}
                download={CV_NAME}
                className="btn-primary gap-3 text-sm"
              >
                <DownloadIcon />
                Download CV
              </a>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 2v7M4 6l3 3 3-3M2 11h10"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}