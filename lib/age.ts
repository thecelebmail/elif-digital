const MONTHS = [
  "jan", "feb", "mar", "apr", "may", "jun",
  "jul", "aug", "sep", "oct", "nov", "dec",
];

function parse(launched: string) {
  const parts = launched.trim().split(/[-/\s]+/);
  const y = Number(parts[0]);
  let m = Number(parts[1]);
  if (Number.isNaN(m)) {
    m = MONTHS.indexOf((parts[1] ?? "").slice(0, 3).toLowerCase()) + 1;
  }
  const d = parts[2] ? Number(parts[2]) : 1;
  if (!y || m < 1 || m > 12 || !d) return null;
  return { y, m, d };
}

export function formatAge(launched: string, now = new Date()): string {
  const p = parse(launched);
  if (!p) return "";

  let months = (now.getFullYear() - p.y) * 12 + (now.getMonth() + 1 - p.m);
  if (now.getDate() < p.d) months -= 1;
  months = Math.max(0, months);

  if (months < 1) return "Less than a month old";

  const years = Math.floor(months / 12);
  const rem = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} year${years > 1 ? "s" : ""}`);
  if (rem) parts.push(`${rem} month${rem > 1 ? "s" : ""}`);
  return `${parts.join(" ")} old`;
}

export function formatLaunch(launched: string): string {
  const p = parse(launched);
  if (!p) return "";
  return new Date(p.y, p.m - 1, 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
}