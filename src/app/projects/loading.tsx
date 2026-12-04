export default function Loading() {
  return (
    <main aria-busy="true" className="mx-auto max-w-6xl px-6 py-32">
      <p role="status">Loading project archive…</p>
      <div aria-hidden="true" className="repo-grid">
        {[1, 2, 3].map((i) => (
          <div key={i} className="repo-item h-40 animate-pulse" />
        ))}
      </div>
    </main>
  );
}
