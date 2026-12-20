// Pulls Google Search Console numbers for your directory sites and writes
// lib/gsc-stats.json, which lib/projects.ts reads at build time.
//
// Usage:   npm run gsc
// Auth:    gsc-key.json in the project root (local), or the GSC_CLIENT_EMAIL and
//          GSC_PRIVATE_KEY environment variables (CI).

import { GoogleAuth } from "google-auth-library";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// ---- Configure your properties here ---------------------------------------
// Domain property:     "sc-domain:example.co.za"
// URL-prefix property: "https://example.co.za/"
const SITES = [
  { slug: "printshopnearme", siteUrl: "sc-domain:printshopnearme.co.za" },
  {
    slug: "koreanmotorsparesnearme",
    siteUrl: "sc-domain:koreanmotorsparesnearme.co.za",
  },
];
// ----------------------------------------------------------------------------

const OUT = "lib/gsc-stats.json";
const KEY_FILE = process.env.GSC_KEY_FILE || "gsc-key.json";
const TREND_MONTHS = 7; // complete months shown in the chart
const MONTHS_BACK = 15; // Search Console keeps ~16 months of data

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const API = "https://www.googleapis.com/webmasters/v3";
const MON = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const iso = (d) => d.toISOString().slice(0, 10);

/** Last day of a month. key = "YYYY-MM". */
function monthEnd(key) {
  const [y, m] = key.split("-").map(Number);
  return iso(new Date(Date.UTC(y, m, 0)));
}

function nextMonth(key) {
  const [y, m] = key.split("-").map(Number);
  return iso(new Date(Date.UTC(y, m, 1))).slice(0, 7);
}

/** Turn daily rows into totals plus a trend of complete months only. */
export function summarise(rows) {
  if (!rows.length) throw new Error("No data returned for this property");

  const days = rows
    .map((r) => ({
      date: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const first = days[0].date;
  const last = days[days.length - 1].date;

  let totalClicks = 0;
  let totalImpressions = 0;
  const byMonth = new Map();
  for (const d of days) {
    totalClicks += d.clicks;
    totalImpressions += d.impressions;
    const key = d.date.slice(0, 7);
    byMonth.set(key, (byMonth.get(key) ?? 0) + d.clicks);
  }

  // Walk every month from first to last so quiet months show as 0, not a gap.
  const complete = [];
  for (
    let key = first.slice(0, 7);
    key <= last.slice(0, 7);
    key = nextMonth(key)
  ) {
    const startedMidMonth = key === first.slice(0, 7) && first.slice(8) !== "01";
    const finished = monthEnd(key) <= last;
    if (!startedMidMonth && finished) {
      complete.push({ key, clicks: byMonth.get(key) ?? 0 });
    }
  }

  const trendMonths = complete.slice(-TREND_MONTHS);
  const spansYears =
    new Set(trendMonths.map((m) => m.key.slice(0, 4))).size > 1;

  const trend = trendMonths.map((m) => {
    const [y, mo] = m.key.split("-");
    const name = MON[Number(mo) - 1];
    return {
      key: m.key,
      month: spansYears ? `${name} ${y.slice(2)}` : name,
      clicks: m.clicks,
    };
  });

  const lastFull = trendMonths[trendMonths.length - 1];
  const lastFullMonth = lastFull
    ? {
        key: lastFull.key,
        label: `${MON[Number(lastFull.key.slice(5)) - 1]} ${lastFull.key.slice(0, 4)}`,
        clicks: lastFull.clicks,
      }
    : null;

  return {
    updatedAt: new Date().toISOString(),
    range: { from: first, to: last },
    totalClicks,
    totalImpressions,
    lastFullMonth,
    trend,
  };
}


async function getClient() {
  let credentials;
  let source = "local key file";

  if (process.env.GSC_SERVICE_ACCOUNT_JSON_B64?.trim()) {
    source = "Base64 GitHub secret";

    const json = Buffer.from(
      process.env.GSC_SERVICE_ACCOUNT_JSON_B64.trim(),
      "base64"
    ).toString("utf8");

    try {
      credentials = JSON.parse(json);
    } catch {
      throw new Error(
        "GSC_SERVICE_ACCOUNT_JSON_B64 does not decode to valid JSON."
      );
    }
  } else if (
    process.env.GSC_CLIENT_EMAIL &&
    process.env.GSC_PRIVATE_KEY
  ) {
    source = "individual GitHub secrets";

    credentials = {
      client_email: process.env.GSC_CLIENT_EMAIL,
      private_key: process.env.GSC_PRIVATE_KEY,
    };
  } else {
    try {
      credentials = JSON.parse(await readFile(KEY_FILE, "utf8"));
    } catch {
      throw new Error(`Could not read ${KEY_FILE}.`);
    }
  }

  if (!credentials.client_email || !credentials.private_key) {
    throw new Error(
      `Invalid credentials from ${source}: missing client_email or private_key.`
    );
  }

  // Normalise private-key formatting.
  credentials.private_key = credentials.private_key
    .replace(/^["']|["']$/g, "")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n")
    .trim();

  if (
    !credentials.private_key.includes("-----BEGIN PRIVATE KEY-----") ||
    !credentials.private_key.includes("-----END PRIVATE KEY-----")
  ) {
    throw new Error(
      `Invalid private key from ${source}: expected a PKCS8 PEM private key.`
    );
  }

  // Validate the key before GoogleAuth attempts to use it.
  try {
    const { createPrivateKey } = await import("node:crypto");
    createPrivateKey(credentials.private_key);
  } catch {
    throw new Error(
      `The private key from ${source} is not a valid PEM/PKCS8 key. Check the original service-account JSON.`
    );
  }

  console.log(`GSC authentication credentials loaded from: ${source}`);

  return new GoogleAuth({
    credentials,
    scopes: [SCOPE],
  }).getClient();
}

async function fetchRows(client, siteUrl) {
  const now = new Date();
  const endDate = iso(
    new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1))
  );
  const startDate = iso(
    new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - MONTHS_BACK, 1))
  );

  const res = await client.request({
    url: `${API}/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
    method: "POST",
    data: { startDate, endDate, dimensions: ["date"], rowLimit: 25000 },
  });
  return res.data.rows ?? [];
}

async function listProperties(client) {
  try {
    const res = await client.request({ url: `${API}/sites` });
    return (res.data.siteEntry ?? []).map((s) => s.siteUrl);
  } catch {
    return [];
  }
}

async function main() {
  const client = await getClient();

  let existing = {};
  try {
    existing = JSON.parse(await readFile(OUT, "utf8"));
  } catch {
    // first run
  }

  let failed = 0;
  for (const { slug, siteUrl } of SITES) {
    try {
      const entry = summarise(await fetchRows(client, siteUrl));
      existing[slug] = entry;
      console.log(
        `✓ ${slug}: ${entry.totalClicks} clicks, ${entry.totalImpressions} impressions (${entry.range.from} to ${entry.range.to})`
      );
    } catch (err) {
      failed++;
      console.error(`✗ ${slug} (${siteUrl}): ${err.message}`);
      const status = err?.response?.status;
      if (status === 403 || status === 404) {
        const props = await listProperties(client);
        console.error(
          props.length
            ? `  This account can see: ${props.join(", ")}\n  Fix the siteUrl in SITES, or add the service account as a user on that property.`
            : "  This account can't see any properties yet. Add its email as a user in Search Console."
        );
      }
    }
  }

  // Keep what succeeded; a failing site never wipes the others.
  await writeFile(OUT, JSON.stringify(existing, null, 2) + "\n");
  console.log(`Wrote ${OUT}`);
  if (failed) process.exit(1);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
