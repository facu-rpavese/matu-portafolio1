import { motion } from 'framer-motion';
import { viewportOnce } from '../../utils/motionVariants';

/**
 * AnimatedText
 * Splits text into words, animates each word up on scroll.
 * Wraps in an overflow-hidden span to create a "reveal" effect.
 *
 * Props:
 *   text      {string}  — the text to animate
 *   el        {string}  — HTML element to render (default: 'p')
 *   className {string}  — classes applied to the wrapper element
 *   delay     {number}  — stagger delay between words in seconds (default: 0.04)
 *
 * Usage:
 *   <AnimatedText el="h2" className="section-title" text="Hello world." />
 */
export default function AnimatedText({
  text,
  el: Element = 'p',
  className = '',
  delay = 0.04,
}) {
  const words = text.split(' ');

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: delay, delayChildren: 0.05 } },
  };

  const wordVariant = {
    hidden:  { opacity: 0, y: '110%' },
    visible: { opacity: 1, y: '0%', transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <Element className={className}>
        {words.map((word, i) => (
          // overflow-hidden clips the word rising from below
          <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
            <motion.span
              variants={wordVariant}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Element>
    </motion.div>
  );
}