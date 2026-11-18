import Image from "next/image";
import type { Project } from "@/lib/projects";
import { formatAge, formatLaunch } from "@/lib/age";
import TrendChart from "./TrendChart";

export default function CaseStudy({ project }: { project: Project }) {
  const hasStats = !!project.stats && project.stats.length > 0;

  return (
    <article
      id={project.slug}
      className="scroll-mt-28 grid gap-8 lg:grid-cols-2 p-8 rounded-2xl bg-white/5 border border-white/10"
    >
      <div>
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.domain}`}
            width={1200}
            height={750}
            className="w-full h-auto rounded-xl border border-white/10"
          />
        ) : (
          <div className="aspect-[16/10] rounded-xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-cyan-500/20 flex items-center justify-center">
            <span className="text-lg font-semibold text-gray-200">
              {project.domain}
            </span>
          </div>
        )}

        <ul className="flex flex-wrap gap-2 mt-4">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-sm text-gray-400 mb-2">
          {project.category} · {project.region}
        </p>
        <h2 className="text-3xl font-bold mb-3">{project.name}</h2>
        <p className="text-gray-300 mb-6">{project.summary}</p>

        <h3 className="text-lg font-semibold mb-2">The problem</h3>
        <p className="text-gray-400 mb-6 leading-relaxed">{project.problem}</p>

        <h3 className="text-lg font-semibold mb-2">What we built</h3>
        <ul className="space-y-2 text-gray-400 mb-6">
          {project.built.map((item) => (
            <li key={item}>✓ {item}</li>
          ))}
        </ul>
          {project.launchedAt && formatLaunch(project.launchedAt) && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Website age</h3>
              <p className="text-sm text-gray-400">
                Launched {formatLaunch(project.launchedAt)} · {formatAge(project.launchedAt)}
              </p>
            </div>
          )}
        

        {hasStats && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Results</h3>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {project.stats!.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <dd className="text-2xl font-bold text-indigo-400">
                    {stat.value}
                  </dd>
                  <dt className="text-xs text-gray-400 mt-1">{stat.label}</dt>
                </div>
              ))}
            </dl>
            {project.statsNote && (
              <p className="text-xs text-gray-500 mt-2">{project.statsNote}</p>
            )}
            {project.trend && (
              <TrendChart
                data={project.trend}
                title="Clicks from Google search per month (complete months)"
              />
            )}
            <p className="text-xs text-gray-500 mt-4">
              Results from our own directories. Results for your business depend on your
              market and competition.
            </p>
          </div>
          
        )}

        <div className="flex flex-wrap gap-4">
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 rounded-xl text-sm font-medium"
          >
            Visit {project.domain}
          </a>
          <a
            href={project.listHref ?? project.url}
            target="_blank"
            rel="noopener"
            className="px-5 py-2.5 rounded-xl border border-white/20 text-sm hover:bg-white/5"
          >
            {project.listCta}
          </a>
        </div>
      </div>
    </article>
  );
}
