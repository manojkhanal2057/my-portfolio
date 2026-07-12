import Reveal from '../ui/Reveal';
import Eyebrow from '../ui/Eyebrow';
import GlassCard from '../ui/GlassCard';
import { skills } from '../../constants/data';

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow index="02">skills</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-xl font-display text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            The tools I reach for
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={0.03 * i} duration={0.5}>
              <GlassCard glow className="h-full p-5">
                <div className="font-mono text-[11px] uppercase tracking-wide text-text-faint">
                  {skill.category}
                </div>
                <div className="mt-2 font-display text-lg text-text">{skill.name}</div>
                <p className="mt-2 text-xs leading-relaxed text-text-dim">{skill.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
