type Point = { month: string; clicks: number };

export default function TrendChart({
  data,
  title,
}: {
  data: Point[];
  title: string;
}) {
  if (data.length < 2) return null;

  const W = 480;
  const H = 170;
  const top = 22;
  const bottom = 28;
  const gap = 10;
  const chartH = H - top - bottom;
  const barW = (W - gap * (data.length - 1)) / data.length;
  const max = Math.max(...data.map((d) => d.clicks));

  const summary = `${title}: ${data
    .map((d) => `${d.month} ${d.clicks}`)
    .join(", ")}`;

  return (
    <figure className="mt-6">
      <figcaption className="text-sm font-semibold mb-2">{title}</figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={summary}
        className="w-full h-auto"
      >
        {data.map((d, i) => {
          const h = Math.max(2, (d.clicks / max) * chartH);
          const x = i * (barW + gap);
          const y = top + chartH - h;
          return (
            <g key={d.month}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                rx={4}
                className="fill-indigo-500"
              />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize="11"
                className="fill-gray-300"
              >
                {d.clicks.toLocaleString("en-GB")}
              </text>
              <text
                x={x + barW / 2}
                y={H - 8}
                textAnchor="middle"
                fontSize="11"
                className="fill-gray-400"
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}