import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, viewportOnce } from '../../utils/motionVariants';

// ── Update with Martina's real details ────────────────────────
const CONTACT_EMAIL = 'hola@macielmartina.com';
const SOCIAL_LINKS  = [
  { label: 'LinkedIn',  href: 'https://linkedin.com/in/martinamaciel' },
  { label: 'WhatsApp',   href: 'https://wa.me/+541165332722'     },
  { label: 'Instagram', href: 'https://instagram.com/macielmrtna'   },
];

const AVAILABILITY = 'Open to full-time roles & freelance projects.';

// Form field definitions — easy to add/remove fields here
const FIELDS = [
  { id: 'name',    label: 'Your name',          type: 'text',     placeholder: 'Ana Ramírez'                },
  { id: 'email',   label: 'Email address',       type: 'email',    placeholder: 'ana@company.com'            },
  { id: 'subject', label: 'Subject',             type: 'text',     placeholder: 'Project enquiry / collab…'  },
];

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm]       = useState(EMPTY_FORM);
  const [sent, setSent]       = useState(false);
  const [errors, setErrors]   = useState({});

  const update = (id, val) => {
    setForm(f => ({ ...f, [id]: val }));
    if (errors[id]) setErrors(e => ({ ...e, [id]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())                          e.name    = 'Please enter your name.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Please enter a valid email.';
    if (!form.message.trim())                       e.message = 'Please write a message.';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    // mailto: fallback — swap for fetch('/api/contact', ...) when ready
    const body    = encodeURIComponent(`${form.message}\n\n— ${form.name}`);
    const subject = encodeURIComponent(form.subject || 'Portfolio enquiry');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <section id="contact" className="section-wrapper border-t border-border-subtle">
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <p className="section-label mb-3">Contact</p>
          <h2 className="section-title">
            Let's build<br />
            <span className="italic text-text-secondary font-light">something together.</span>
          </h2>
        </motion.div>

        {/* ── Two-column layout ───────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── Left — contact info ─────────────────────────── */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-10"
          >

            {/* Availability status */}
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" />
              <span className="font-sans text-sm text-text-secondary">{AVAILABILITY}</span>
            </div>

            {/* Direct email */}
            <div className="flex flex-col gap-2">
              <span className="section-label text-[10px]">Email</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="
                  font-display text-2xl md:text-3xl text-text-primary
                  hover:text-accent transition-colors duration-300
                  break-all
                "
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {/* Social links */}
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-col gap-4"
            >
              <span className="section-label text-[10px]">Find me online</span>
              <div className="flex flex-col gap-3">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <motion.a
                    key={href}
                    variants={staggerItem}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group inline-flex items-center gap-3
                      font-sans text-sm text-text-secondary
                      hover:text-accent transition-colors duration-300
                      w-fit
                    "
                  >
                    {/* Animated dash */}
                    <span className="
                      block w-4 h-px bg-text-muted
                      group-hover:w-8 group-hover:bg-accent
                      transition-all duration-300
                    " />
                    {label}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Response time note */}
            <p className="font-sans text-xs text-text-muted leading-relaxed max-w-xs">
              I typically respond within 24–48 hours. For urgent enquiries,
              reach out directly via email or LinkedIn.
            </p>

          </motion.div>

          {/* ── Right — contact form ─────────────────────────── */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <SuccessState key="success" onReset={() => setSent(false)} />
              ) : (
                <ContactForm
                  key="form"
                  form={form}
                  errors={errors}
                  update={update}
                  onSubmit={handleSubmit}
                />
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   ContactForm
   ───────────────────────────────────────────────────────────── */
function ContactForm({ form, errors, update, onSubmit }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-5"
    >
      {/* Text fields */}
      {FIELDS.map(({ id, label, type, placeholder }) => (
        <Field
          key={id}
          id={id}
          label={label}
          type={type}
          placeholder={placeholder}
          value={form[id]}
          error={errors[id]}
          onChange={val => update(id, val)}
        />
      ))}

      {/* Message textarea */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-sans text-xs text-text-muted tracking-wide uppercase">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project, timeline, and what you're looking for…"
          value={form.message}
          onChange={e => update('message', e.target.value)}
          className={`
            w-full resize-none rounded-md px-4 py-3
            bg-bg-surface border
            font-sans text-sm text-text-primary
            placeholder:text-text-muted
            outline-none transition-colors duration-300
            ${errors.message
              ? 'border-red-500/50 focus:border-red-500'
              : 'border-border-subtle focus:border-accent'}
          `}
        />
        {errors.message && (
          <p className="font-sans text-xs text-red-400">{errors.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        onClick={onSubmit}
        className="btn-primary w-full justify-center mt-2"
      >
        Send message
        <SendIcon />
      </button>

    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Field — reusable labeled input
   ───────────────────────────────────────────────────────────── */
function Field({ id, label, type, placeholder, value, error, onChange }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-sans text-xs text-text-muted tracking-wide uppercase">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`
          w-full rounded-md px-4 py-3
          bg-bg-surface border
          font-sans text-sm text-text-primary
          placeholder:text-text-muted
          outline-none transition-colors duration-300
          ${error
            ? 'border-red-500/50 focus:border-red-500'
            : 'border-border-subtle focus:border-accent'}
        `}
      />
      {error && (
        <p className="font-sans text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SuccessState — replaces the form after submission
   ───────────────────────────────────────────────────────────── */
function SuccessState({ onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="
        flex flex-col items-start gap-6
        p-8 rounded-lg border border-accent/20
        bg-bg-surface
      "
    >
      {/* Gold checkmark */}
      <div className="w-10 h-10 rounded-full border border-accent/40 bg-accent-glow flex items-center justify-center">
        <CheckIcon />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl text-text-primary">Message sent.</h3>
        <p className="font-sans text-sm text-text-secondary leading-relaxed">
          Thanks for reaching out — I'll get back to you within 48 hours.
        </p>
      </div>

      <button
        onClick={onReset}
        className="btn-ghost text-sm"
      >
        Send another
      </button>
    </motion.div>
  );
}

/* ── Icons ───────────────────────────────────────────────────── */
function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 2L2 7l4 2 1 4 5-11z"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3 8l3.5 3.5L13 4"
        stroke="#C9A96E" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}