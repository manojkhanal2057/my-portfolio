import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { navLinks, profile } from '../../constants/data';
import { useActiveSection } from '../../hooks/useActiveSection';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', light);
  }, [light]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-40"
    >
      <div
        className={`mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 ${
          scrolled
            ? 'border-white/[0.08] bg-[#09090b]/70 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#home" data-cursor="hover" className="font-display text-lg font-semibold tracking-tight text-white">
          {profile.initials}
          <span className="text-indigo-400">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="hover"
              className="relative px-4 py-2 text-sm text-text-dim transition-colors hover:text-white"
            >
              {active === link.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/[0.08]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className={`relative z-10 ${active === link.href ? 'text-white' : ''}`}>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="GitHub" className="text-text-dim hover:text-white transition-colors">
            <FiGithub size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="LinkedIn" className="text-text-dim hover:text-white transition-colors">
            <FiLinkedin size={18} />
          </a>
          <button
            onClick={() => setLight((v) => !v)}
            data-cursor="hover"
            aria-label="Toggle theme"
            className="text-text-dim hover:text-white transition-colors"
          >
            {light ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <a
            href={profile.resumeUrl}
            download
            data-cursor="hover"
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
          >
            Resume
          </a>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-cursor="hover"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mx-4 mt-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090b]/95 backdrop-blur-xl"
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm text-text-dim hover:bg-white/[0.05] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-4 px-4 pt-3 border-t border-white/[0.06] mt-2">
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-text-dim hover:text-white">
                  <FiGithub size={18} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-text-dim hover:text-white">
                  <FiLinkedin size={18} />
                </a>
                <a href={profile.resumeUrl} download className="ml-auto text-sm text-white underline underline-offset-4">
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
