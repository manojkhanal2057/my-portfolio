// A small code-comment styled label used to introduce every section,
// e.g. "// 02  skills". Ties the developer's own vernacular (comments,
// file indices) into the page's structure instead of decorative numbering.
export default function Eyebrow({ index, children }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[13px] text-indigo-400/80 mb-4 tracking-wide">
      <span className="text-text-faint">{'//'}</span>
      {index && <span>{index}</span>}
      <span className="text-text-dim">{children}</span>
    </div>
  );
}
