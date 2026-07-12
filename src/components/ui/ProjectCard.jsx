import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-surface backdrop-blur-xl transition-[border-color,background-color] duration-300 hover:border-border-strong hover:bg-surface-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <div
          className="absolute inset-0 flex items-center justify-center font-mono text-xs text-text-faint transition-transform duration-500 group-hover:scale-[1.06]"
          style={{
            background:
              'radial-gradient(120% 120% at 0% 0%, rgba(79,70,229,0.22), transparent 55%), radial-gradient(120% 120% at 100% 100%, rgba(6,182,212,0.16), transparent 55%), #0c0e14',
          }}
        >
          <span className="rounded-full border border-border bg-black/20 px-3 py-1 backdrop-blur-sm">
            {project.name}
          </span>
        </div>
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(circle_at_center,#000,transparent_75%)]" />
        <span className="absolute right-4 top-4 font-mono text-[11px] text-text-faint">{project.year}</span>
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl text-text sm:text-2xl">{project.name}</h3>
          <span className="font-mono text-xs text-text-faint">0{index + 1}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-text-dim">{project.summary}</p>

        <ul className="mt-4 space-y-1.5">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-text-dim">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-text-dim"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-5 border-t border-border pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="inline-flex items-center gap-1.5 text-sm text-text-dim transition-colors hover:text-text"
          >
            <FiGithub size={15} /> Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="inline-flex items-center gap-1.5 text-sm text-text-dim transition-colors hover:text-text"
          >
            Live Demo <FiArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
