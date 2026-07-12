import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import Eyebrow from '../ui/Eyebrow';
import { experience } from '../../constants/data';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <Eyebrow index="04">experience</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-xl font-display text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            Where I&apos;ve worked
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500 via-cyan-400/60 to-transparent sm:left-[9px]"
          />

          <div className="space-y-14">
            {experience.map((job, i) => (
              <Reveal key={job.role + job.period} delay={0.1 * i} direction="right">
                <div className="relative pl-8 sm:pl-12">
                  <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-indigo-400 bg-bg sm:h-[19px] sm:w-[19px]" />
                  <div className="mb-1 font-mono text-xs uppercase tracking-wide text-cyan-400/90">
                    {job.period}
                  </div>
                  <h3 className="font-display text-xl text-text sm:text-2xl">{job.role}</h3>
                  <div className="mt-0.5 text-sm text-text-dim">{job.company}</div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-dim">{job.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-text-dim">
                        <span className="h-1 w-1 rounded-full bg-violet-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
