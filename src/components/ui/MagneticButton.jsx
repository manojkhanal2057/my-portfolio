import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const variants = {
  primary:
    'bg-white text-black hover:bg-zinc-200',
  outline:
    'border border-white/15 text-white hover:border-white/30 hover:bg-white/[0.06]',
  ghost: 'text-text-dim hover:text-white',
};

export default function MagneticButton({
  as: Tag = 'button',
  children,
  variant = 'primary',
  className = '',
  strength = 0.35,
  ...rest
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = motion[Tag] ?? motion.button;

  return (
    <MotionTag
      ref={ref}
      data-cursor="hover"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
