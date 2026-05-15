import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem } from '../../utils/motionVariants';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center px-6">
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center text-center gap-6 max-w-md"
      >
        {/* Large 404 */}
        <motion.span
          variants={staggerItem}
          className="font-display text-[8rem] leading-none text-bg-subtle select-none"
        >
          404
        </motion.span>

        <motion.h1
          variants={staggerItem}
          className="font-display text-3xl text-text-primary"
        >
          Page not found.
        </motion.h1>

        <motion.p
          variants={staggerItem}
          className="font-sans text-sm text-text-secondary leading-relaxed"
        >
          The page you're looking for doesn't exist or has been moved.
          Head back to the portfolio.
        </motion.p>

        <motion.a
          variants={staggerItem}
          href="/"
          className="btn-primary mt-2"
        >
          Back to portfolio
        </motion.a>
      </motion.div>
    </div>
  );
}