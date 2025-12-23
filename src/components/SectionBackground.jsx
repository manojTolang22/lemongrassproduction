export default function SectionBackground({ children, className = "" }) {
  return (
    <section className={`relative overflow-hidden bg-slate-950 ${className}`}>
      {/* top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-green-500/40 to-transparent" />

      {/* background glows */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

      {children}
    </section>
  );
}
