import raw from "./gsc-stats.json";

type GscEntry = {
  updatedAt: string;
  range: { from: string; to: string };
  totalClicks: number;
  totalImpressions: number;
  lastFullMonth: { key: string; label: string; clicks: number } | null;
  trend: { key: string; month: string; clicks: number }[];
};

const data = raw as unknown as Record<string, GscEntry | undefined>;

/** 699 -> "699", 8265 -> "8.3K", 876014 -> "876K", 1250000 -> "1.25M" */
function compact(n: number): string {
  if (n < 1000) return String(n);
  if (n < 100_000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  if (n < 1_000_000) return `${Math.round(n / 1000)}K`;
  return `${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
}

function formatRange(from: string, to: string): string {
  const f = new Date(`${from}T00:00:00Z`);
  const t = new Date(`${to}T00:00:00Z`);
  const opts = { timeZone: "UTC" } as const;
  const dm = (d: Date) =>
    d.toLocaleDateString("en-GB", { ...opts, day: "numeric", month: "short" });
  const dmy = (d: Date) =>
    d.toLocaleDateString("en-GB", {
      ...opts,
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return f.getUTCFullYear() === t.getUTCFullYear()
    ? `${dm(f)} – ${dmy(t)}`
    : `${dmy(f)} – ${dmy(t)}`;
}

/** Fields to merge into a project. Returns {} when there is no data for it. */
export function gscFor(slug: string) {
  const d = data[slug];
  if (!d) return {};

  const stats = [
    { label: "Clicks from Google search", value: compact(d.totalClicks) },
    {
      label: "Google search impressions",
      value: compact(d.totalImpressions),
    },
  ];
  if (d.lastFullMonth) {
    stats.push({
      label: `Monthly clicks (${d.lastFullMonth.label})`,
      value: compact(d.lastFullMonth.clicks),
    });
  }

  return {
    stats,
    statsNote: `Google Search Console, ${formatRange(d.range.from, d.range.to)}`,
    trend: d.trend.map(({ month, clicks }) => ({ month, clicks })),
  };
}
