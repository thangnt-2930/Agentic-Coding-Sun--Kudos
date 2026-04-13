import type { UserStats } from "@/types/live-board";

interface StatsPanelProps {
  stats: UserStats;
  labels: {
    kudosReceived: string;
    kudosSent: string;
    heartsReceived: string;
    secretBoxOpened: string;
    secretBoxUnopened: string;
  };
}

function StatRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-white">
        {label}
      </span>
      <span className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold leading-10 text-[var(--color-accent-gold)]">
        {value}
      </span>
    </div>
  );
}

export function StatsPanel({ stats, labels }: StatsPanelProps) {
  return (
    <div className="flex flex-col gap-4 p-6">
      <StatRow label={labels.kudosReceived} value={stats.kudosReceived} />
      <StatRow label={labels.kudosSent} value={stats.kudosSent} />
      <StatRow label={labels.heartsReceived} value={stats.heartsReceived} />

      {/* Divider */}
      <div className="w-full h-px bg-[var(--color-divider)]" />

      <StatRow label={labels.secretBoxOpened} value={stats.secretBoxOpened} />
      <StatRow label={labels.secretBoxUnopened} value={stats.secretBoxUnopened} />
    </div>
  );
}
