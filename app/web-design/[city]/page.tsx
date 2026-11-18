import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/lib/cities";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

// Only the cities in lib/cities.ts exist. Anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(cities).map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};

  const path = `/web-design/${slug}`;

  return {
    // The layout title template adds "| Elif Digital".
    title: `Website Design ${city.name}`,
    description: city.description,
    alternates: { canonical: path },
    // Page-level openGraph replaces the layout's, so repeat what you need.
    openGraph: {
      type: "website",
      locale: "en_ZA",
      siteName: SITE_NAME,
      url: path,
      title: `Website Design ${city.name} | ${SITE_NAME}`,
      description: city.description,
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME },
      ],
    },
  };
}

const services = [
  {
    title: "Website design and development",
    text: "Custom, mobile-friendly websites built to show what you offer, build trust and make it easy for customers to contact you.",
  },
  {
    title: "SEO setup",
    text: "Clean page structure, fast loading and Google indexing set up from day one, so search engines understand your business.",
  },
  {
    title: "Hosting and support",
    text: "Domain and hosting set up for you, with support after launch and optional ongoing updates as you grow.",
  },
];

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const url = `${SITE_URL}/web-design/${slug}`;
  const otherCities = Object.entries(cities).filter(([key]) => key !== slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Website design in ${city.name}`,
      serviceType: "Website design and SEO setup",
      url,
      description: city.description,
      provider: {
        "@type": "ProfessionalService",
        name: SITE_NAME,
        url: SITE_URL,
      },
      areaServed: { "@type": "City", name: city.name },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: `Website design ${city.name}`,
          item: url,
        },
      ],
    },
  ];

  return (
    <article className="max-w-5xl mx-auto px-6 pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-white">
          Home
        </Link>{" "}
        / <span>Website design {city.name}</span>
      </nav>

      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        Website Design {city.name}
      </h1>

      <p className="text-xl text-gray-300 mb-6">{city.description}</p>
      <p className="text-gray-400 mb-12 leading-relaxed max-w-3xl">
        {city.intro}
      </p>

      <h2 className="text-3xl font-bold mb-6">
        What we build for {city.name} businesses
      </h2>
      <div className="grid md:grid-cols-3 gap-6 mb-14">
        {services.map((s) => (
          <div
            key={s.title}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >
            <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold mb-4">Industries we build for</h2>
      <ul className="flex flex-wrap gap-3 mb-14">
        {city.industries.map((industry) => (
          <li
            key={industry}
            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
          >
            {industry}
          </li>
        ))}
      </ul>

      <h2 className="text-3xl font-bold mb-4">
        Areas we serve in and around {city.name}
      </h2>
      <p className="text-gray-400 mb-4 max-w-3xl leading-relaxed">
        {city.localNote}
      </p>
      <ul className="flex flex-wrap gap-3 mb-14">
        {city.areas.map((area) => (
          <li
            key={area}
            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
          >
            {area}
          </li>
        ))}
      </ul>

      <h2 className="text-3xl font-bold mb-6">
        Questions from {city.name} businesses
      </h2>
      <div className="space-y-6 mb-14 max-w-3xl">
        {city.faqs.map((faq) => (
          <div key={faq.q}>
            <h3 className="text-lg font-semibold mb-2">{faq.q}</h3>
            <p className="text-gray-400 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-white/5 border border-white/10 mb-14">
        <h2 className="text-2xl font-bold mb-3">
          Looking for a web developer in {city.name}?
        </h2>
        <p className="text-gray-400 mb-6">
          Book a free strategy call and we will talk through your business, your
          goals and which package fits. No obligation.
        </p>
        <div className="flex flex-wrap gap-4">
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

      <h2 className="text-xl font-semibold mb-3">Also serving</h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-gray-300">
        {otherCities.map(([key, other]) => (
          <li key={key}>
            <Link
              href={`/web-design/${key}`}
              className="underline underline-offset-4 hover:text-white"
            >
              Website design {other.name}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
