import { useEffect, useRef, useState } from "react";
import { Trophy, Rocket, Medal, type LucideIcon } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const items = [
  { icon: Trophy, value: 10, decimals: 0, label: "Top 10 Finalist", sub: "Ashwamedh Hackathon" },
  { icon: Rocket, value: 15, decimals: 0, label: "Top 15 Teams", sub: "Habitia 2025 Innovation Challenge" },
  { icon: Medal, value: 50, decimals: 0, label: "Top 50 Elite Coders", sub: "ECWoC 2026 Contributors" },
];

function MetricCard({
  icon: Icon, value, decimals, label, sub,
}: {
  icon: LucideIcon; value: number; decimals: number; label: string; sub: string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const duration = 1500;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - start) / duration, 1);
            setVal(value * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="glass glass-hover rounded-3xl p-8 text-center relative overflow-hidden group">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <Icon className="w-8 h-8 mx-auto text-primary mb-4" />
        <div className="text-5xl md:text-6xl font-bold gradient-text mb-2 tabular-nums">
          {val.toFixed(decimals)}
        </div>
        <p className="font-semibold text-sm">{label}</p>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
      </div>
    </div>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Highlights" title="Achievements" />
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it) => (
            <MetricCard key={it.label} {...it} />
          ))}
        </div>
      </div>
    </section>
  );
}
