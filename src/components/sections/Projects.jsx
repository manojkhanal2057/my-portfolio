import Reveal from '../ui/Reveal';
import Eyebrow from '../ui/Eyebrow';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../constants/data';

export default function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow index="03">selected work</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-xl font-display text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            Products, not just projects
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={0.08 * i}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
