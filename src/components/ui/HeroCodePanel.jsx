import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiJavascript,
} from 'react-icons/si';

const codeLines = [
  { text: 'const developer = {', color: 'text-zinc-400' },
  { text: "  name: 'Manoj Khanal',", color: 'text-zinc-200', indent: 1 },
  { text: "  role: 'Full Stack MERN Developer',", color: 'text-zinc-200', indent: 1 },
  { text: "  stack: ['React', 'Node', 'Mongo'],", color: 'text-zinc-200', indent: 1 },
  { text: '  focus: () => buildSomethingGood(),', color: 'text-zinc-200', indent: 1 },
  { text: '};', color: 'text-zinc-400' },
];

const orbitIcons = [
  { Icon: SiReact, color: '#61DAFB', radius: 190, duration: 22, offset: 0 },
  { Icon: SiNodedotjs, color: '#8CC84B', radius: 190, duration: 22, offset: 90 },
  { Icon: SiMongodb, color: '#47A248', radius: 190, duration: 22, offset: 180 },
  { Icon: SiTailwindcss, color: '#38BDF8', radius: 190, duration: 22, offset: 270 },
  { Icon: SiExpress, color: '#e4e4e7', radius: 150, duration: 18, offset: 45 },
  { Icon: SiJavascript, color: '#F7DF1E', radius: 150, duration: 18, offset: 225 },
];

function useTypedLines(lines, speed = 22, startDelay = 500) {
  const [visibleChars, setVisibleChars] = useState(0);
  const fullText = lines.map((l) => l.text).join('\n');

  useEffect(() => {
    let timeout;
    let i = 0;
    const start = setTimeout(function tick() {
      i += 1;
      setVisibleChars(i);
      if (i < fullText.length) {
        timeout = setTimeout(tick, speed);
      }
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearTimeout(timeout);
    };
  }, [fullText, speed, startDelay]);

  const typed = fullText.slice(0, visibleChars);
  return typed.split('\n');
}

export default function HeroCodePanel() {
  const typedLines = useTypedLines(codeLines);

  return (
    <div className="relative flex items-center justify-center h-[420px] w-full lg:h-[520px]">
      {/* Orbiting tech icons */}
      {orbitIcons.map(({ Icon, color, radius, duration, offset }, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2"
          style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
          animate={{ rotate: 360 }}
          transition={{ duration, repeat: Infinity, ease: 'linear', delay: -(offset / 360) * duration }}
        >
          <motion.div
            className="absolute rounded-xl border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-md"
            style={{ left: '100%', top: '50%', translateX: '-50%', translateY: '-50%' }}
            animate={{ rotate: -360 }}
            transition={{ duration, repeat: Infinity, ease: 'linear', delay: -(offset / 360) * duration }}
          >
            <Icon size={20} color={color} />
          </motion.div>
        </motion.div>
      ))}

      {/* Glow orb behind panel */}
      <motion.div
        aria-hidden
        className="absolute h-72 w-72 rounded-full blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(79,70,229,0.35), transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Code editor glass card */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        whileHover={{ y: -6 }}
        className="relative z-10 w-[300px] rounded-2xl border border-white/10 bg-[#0d0e14]/80 shadow-2xl shadow-black/50 backdrop-blur-xl sm:w-[340px]"
      >
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-3 font-mono text-[11px] text-text-faint">developer.js</span>
        </div>
        <div className="min-h-[168px] px-5 py-4 font-mono text-[13px] leading-6">
          {typedLines.map((line, idx) => (
            <div key={idx} className={codeLines[idx]?.color ?? 'text-zinc-200'}>
              {line}
              {idx === typedLines.length - 1 && (
                <span className="ml-0.5 inline-block h-[14px] w-[7px] translate-y-0.5 animate-pulse bg-indigo-400" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
