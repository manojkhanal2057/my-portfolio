import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiDownload } from 'react-icons/fi';
import { profile } from '../../constants/data';
import MagneticButton from '../ui/MagneticButton';
import HeroCodePanel from '../ui/HeroCodePanel';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-32 pb-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="mb-6 font-mono text-sm text-cyan-400/90">
            Hi, I&apos;m {profile.name.split(' ')[0]} <span className="text-text-faint">— {profile.role}</span>
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[13vw] leading-[0.98] tracking-tight text-text sm:text-6xl md:text-7xl lg:text-[4.6rem]"
          >
            Building Digital
            <br />
            Experiences That
            <br />
            <span className="text-gradient">People Love.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-lg text-base leading-relaxed text-text-dim sm:text-lg">
            Full Stack MERN Developer focused on building scalable web applications
            and beautiful user experiences.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton as="a" href="#work" variant="primary">
              View Work <FiArrowRight />
            </MagneticButton>
            <MagneticButton as="a" href="#contact" variant="outline">
              Hire Me
            </MagneticButton>
            <MagneticButton as="a" href={profile.resumeUrl} download variant="ghost">
              <FiDownload /> Resume
            </MagneticButton>
          </motion.div>

          <motion.div variants={item} className="mt-16 hidden items-center gap-2 text-text-faint sm:flex">
            <FiArrowDown className="animate-bounce" />
            <span className="font-mono text-xs uppercase tracking-widest">Scroll to explore</span>
          </motion.div>
        </motion.div>

        <HeroCodePanel />
      </div>
    </section>
  );
}
