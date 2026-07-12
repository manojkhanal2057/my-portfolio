import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../../constants/data';

export default function Footer() {
  return (
    <footer className="relative border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-text-faint">
          © {new Date().getFullYear()} {profile.name}. Built from scratch.
        </p>

        <div className="flex items-center gap-5">
          <a href={profile.github} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="GitHub" className="text-text-dim transition-colors hover:text-text">
            <FiGithub size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="LinkedIn" className="text-text-dim transition-colors hover:text-text">
            <FiLinkedin size={17} />
          </a>
          <a href={`mailto:${profile.email}`} data-cursor="hover" aria-label="Email" className="text-text-dim transition-colors hover:text-text">
            <FiMail size={17} />
          </a>
          <a
            href="#home"
            data-cursor="hover"
            aria-label="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-dim transition-colors hover:border-border-strong hover:text-text"
          >
            <FiArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
