import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "@/components/work/CaseStudy";
import { projects } from "@/lib/projects";
export const revalidate = 86400; // rebuild at most once a day

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "South African business directories we have built and run: fast, search-friendly platforms that connect local customers with local businesses.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Work</h1>
      <p className="text-xl text-gray-300 max-w-3xl mb-4">
        We build websites for clients, and we run our own business directories.
        These are platforms we designed, built and operate ourselves.
      </p>
      <p className="text-gray-400 max-w-3xl mb-14 leading-relaxed">
        Each one is a Next.js site with a database behind it, built to load
        quickly, be understood by search engines and send real enquiries to the
        businesses listed.
      </p>
      <p className="text-gray-400 max-w-4xl mb-14 leading-relaxed">
        <strong>Results from our own directories; results for your business depend on your market and competition.</strong>
      </p>

      <div className="space-y-10 mb-20">
        {projects.map((project) => (
          <CaseStudy key={project.slug} project={project} />
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center">
        <h2 className="text-2xl font-bold mb-3">Want a site like these?</h2>
        <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
          Whether you need a business website or a directory of your own, book a
          free strategy call and we will talk through what fits.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/#book"
            className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-xl font-medium"
          >
            Book a free strategy call
          </Link>
          <Link
            href="/#pricing"
            className="inline-block px-6 py-3 rounded-xl border border-white/20 hover:bg-white/5"
          >
            View pricing
          </Link>
        </div>
      </div>
    </div>
  );
}
