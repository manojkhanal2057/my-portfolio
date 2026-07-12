import { motion } from 'framer-motion';

// Fixed, full-viewport ambient layer: soft moving blur lights over a faint grid.
// Sits behind all content (z-0), shared across the whole page rather than
// re-created per section so it reads as one continuous atmosphere.
export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-bg" aria-hidden>
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />

      <motion.div
        className="absolute -top-40 left-[8%] h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(79,70,229,0.22), transparent 70%)' }}
        animate={{ x: [0, 40, -20, 0], y: [0, 30, -10, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[30%] right-[6%] h-[480px] w-[480px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.16), transparent 70%)' }}
        animate={{ x: [0, -30, 20, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[30%] h-[560px] w-[560px] rounded-full blur-[160px]"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.14), transparent 70%)' }}
        animate={{ x: [0, 25, -25, 0], y: [0, -15, 15, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
