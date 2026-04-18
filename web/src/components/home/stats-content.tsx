import { StatCounter } from "@/components/ui/stat-counter";
import { STATS } from "@/lib/constants";

/** Stats display — renders StatCounter client components within a server-rendered wrapper.
 *  Note: StatCounter is already a "use client" component, so this server component
 *  provides the static HTML structure while the counters hydrate on the client. */
export function StatsContent() {
  return (
    <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
      {STATS.map((stat, i) => (
        <StatCounter
          key={stat.label}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
          delay={i * 0.1}
          dark
        />
      ))}
    </dl>
  );
}
