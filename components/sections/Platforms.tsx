import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Platforms() {
  if (projects.length === 0) return null;

  return (
    <section
      id="platforms"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-4 text-center">Platforms We Run</h2>
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
        Alongside client work, we build and operate our own South African
        business directories. The same skills go into your website.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <div
            key={p.slug}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col"
          >
            <p className="text-sm text-gray-400 mb-2">
              {p.category} · {p.region}
            </p>
            <h3 className="text-xl font-semibold mb-3">{p.name}</h3>
            <p className="text-gray-300 text-sm leading-relaxed flex-1">
              {p.summary}
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-sm">
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
              >
                Visit {p.domain}
              </a>
              <Link
                href={`/work#${p.slug}`}
                className="text-gray-300 hover:text-white underline underline-offset-4"
              >
                How we built it
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
