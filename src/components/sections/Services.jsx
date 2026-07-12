import {
  FiLayout,
  FiServer,
  FiShare2,
  FiBox,
  FiDatabase,
  FiCode,
  FiUploadCloud,
  FiZap,
} from 'react-icons/fi';
import Reveal from '../ui/Reveal';
import Eyebrow from '../ui/Eyebrow';
import GlassCard from '../ui/GlassCard';
import { services } from '../../constants/data';

const icons = [FiLayout, FiBox, FiShare2, FiServer, FiDatabase, FiCode, FiUploadCloud, FiZap];

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow index="05">services</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-xl font-display text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            How I can help
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={service.name} delay={0.05 * i}>
                <GlassCard glow className="h-full p-6">
                  <div className="inline-flex rounded-xl border border-border bg-white/[0.03] p-3">
                    <Icon className="text-indigo-400" size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-lg text-text">{service.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-dim">{service.description}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
