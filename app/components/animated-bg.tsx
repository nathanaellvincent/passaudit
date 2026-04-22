/**
 * Ambient background for PassAudit — three cool-tone orbs (emerald /
 * cyan / indigo) drifting behind a faint dot grid. All colours come
 * from CSS variables so the look holds in both themes.
 */
export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
      <div className="grid-overlay" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 40%, var(--vignette) 100%)",
        }}
      />
    </div>
  );
}
