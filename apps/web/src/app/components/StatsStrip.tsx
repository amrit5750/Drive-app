type Stat = { label: string; value: string; sub?: string };

export default function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-white/10 bg-neutral-900/60 p-4 text-center shadow-sm transition hover:shadow-md"
          >
            <div className="text-2xl font-semibold tracking-tight text-white">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-gray-300">{s.label}</div>
            {s.sub ? (
              <div className="mt-1 text-xs text-gray-500">{s.sub}</div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
