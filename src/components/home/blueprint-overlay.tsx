export function BlueprintOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="absolute inset-0 bg-dot-grid" style={{ opacity: "var(--bg-dot-opacity)" }} />
      <div
        className="absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 65% 0%, var(--accent-signal-dim), transparent 70%)",
        }}
      />
    </div>
  );
}
