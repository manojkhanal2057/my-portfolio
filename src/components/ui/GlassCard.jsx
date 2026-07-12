export default function GlassCard({ children, className = '', glow = false, as: Tag = 'div', ...rest }) {
  const handleMouseMove = glow
    ? (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    : undefined;

  return (
    <Tag
      onMouseMove={handleMouseMove}
      className={`group relative rounded-2xl border border-border bg-surface backdrop-blur-xl transition-colors duration-300 hover:border-border-strong hover:bg-surface-hover ${className}`}
      {...rest}
    >
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(79,70,229,0.16), transparent 70%)',
          }}
        />
      )}
      {children}
    </Tag>
  );
}
