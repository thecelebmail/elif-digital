import { cities } from "@/lib/cities";

type CityPageParams = {
  params: Promise<{ city: keyof typeof cities }>;
};

export async function generateMetadata({ params }: CityPageParams) {
  const { city: cityKey } = await params;
  const city = cities[cityKey];

  return {
    title: `Website Design ${city?.name}`,
    description: city?.description,
  };
}

export default async function CityPage({ params }: CityPageParams) {
  const { city: cityKey } = await params;
  const city = cities[cityKey];

  if (!city) {
    return <div className="pt-24 text-center">City not found</div>;
  }

  return (
   <section className="max-w-5xl mx-auto px-6 py-38">
  <h1 className="text-5xl font-bold mb-6">
    Website Design {city.name}
  </h1>

  <p className="text-xl text-gray-300 mb-8">
    {city.description}
  </p>

  <p className="text-gray-400 mb-6">
    We provide affordable web development, SEO setup, hosting,
    and mobile-friendly website solutions tailored for businesses in{" "}
    {city.name}. Whether you're a startup, small business, or established
    brand, we build websites that look great and actually convert visitors
    into customers.
  </p>

  <p className="text-gray-400 mb-6">
    Every website we build for clients in {city.name} is fully
    mobile-responsive, fast-loading, and optimised for search engines
    from day one. We handle everything — design, development, hosting
    setup, and ongoing support — so you can focus on running your
    business.
  </p>

  <p className="text-gray-400 mb-6">
    Our SEO services help {city.name} businesses rank higher on Google
    for the searches that matter most. From local SEO to on-page
    optimisation, we make sure your customers can find you before they
    find your competitors.
  </p>

  <p className="text-gray-400 mb-6">
    We've worked with businesses across {city.name} in industries
    including retail, hospitality, professional services, healthcare,
    and trades. No matter your niche, we tailor the design and content
    to your specific audience and goals.
  </p>

  <p className="text-gray-400">
    Looking for a web developer in {city.name}? Get in touch today for
    a free consultation and quote. We make it simple to get a
    professional online presence without the agency price tag.
  </p>
</section>
  );
}