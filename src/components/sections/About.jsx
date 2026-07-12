import { FiCode, FiLayers, FiZap, FiTrendingUp } from 'react-icons/fi';
import Reveal from '../ui/Reveal';
import Eyebrow from '../ui/Eyebrow';
import GlassCard from '../ui/GlassCard';
import { profile, stats } from '../../constants/data';

const focusPoints = [
  { icon: FiCode, title: 'Problem solving', text: 'I look for the root cause, not the quickest patch.' },
  { icon: FiLayers, title: 'Backend architecture', text: 'Data models and APIs designed to hold up under growth.' },
  { icon: FiZap, title: 'Performance', text: 'Fast by default — lean bundles, optimized queries.' },
  { icon: FiTrendingUp, title: 'Continuous learning', text: 'Every project is a chance to raise my own bar.' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow index="01">about</Eyebrow>
        </Reveal>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl leading-tight tracking-tight text-text sm:text-5xl">
                Two years in, still obsessed with getting the details right.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 text-base leading-relaxed text-text-dim">{profile.bio}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <GlassCard key={stat.label} glow className="px-5 py-5">
                    <div className="font-display text-3xl text-text">{stat.value}</div>
                    <div className="mt-1 font-mono text-xs uppercase tracking-wide text-text-faint">
                      {stat.label}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {focusPoints.map((point, i) => (
              <Reveal key={point.title} delay={0.1 + i * 0.08}>
                <GlassCard glow className="h-full p-6">
                  <point.icon className="text-indigo-400" size={22} />
                  <h3 className="mt-4 font-display text-lg text-text">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-dim">{point.text}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
