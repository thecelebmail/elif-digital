export type CityFaq = { q: string; a: string };

export type City = {
  name: string;
  province: string;
  /** Meta description (aim for 120-160 characters). */
  description: string;
  /** Unique opening paragraph written specifically for this city. */
  intro: string;
  /** Suburbs / business areas you can genuinely serve. */
  areas: string[];
  /** Industries you can build for (capabilities, not past-client claims). */
  industries: string[];
  /** Short local angle, unique to this city. */
  localNote: string;
  /** City-specific questions and answers. */
  faqs: CityFaq[];
};

/**
 * HOW TO ADD A CITY
 * Every city needs its own intro, localNote, areas, industries and FAQs.
 * Do NOT copy another city's text and swap the name: Google treats that as
 * thin/doorway content. Only add a city when you can say something real and
 * useful about it. Keep claims factual (no invented client work).
 */
export const cities: Record<string, City> = {
  "cape-town": {
    name: "Cape Town",
    province: "Western Cape",
    description:
      "Website design and SEO for Cape Town businesses. Fast, mobile-friendly sites that help local customers and visitors find you on Google.",
    intro:
      "Cape Town's economy runs on visibility. Visitors search before they arrive, locals search for the closest option, and both decide within seconds. A website that loads quickly on a phone, appears in local searches and makes it easy to book or enquire can be the difference between being found and being skipped. We build Cape Town business websites with exactly that in mind.",
    areas: [
      "City Bowl",
      "Sea Point",
      "Century City",
      "Table View",
      "Claremont",
      "Bellville",
      "Somerset West",
      "Woodstock",
    ],
    industries: [
      "Tourism and guest houses",
      "Restaurants and wine estates",
      "Creative and film services",
      "Tech start-ups",
      "Property and renovation",
      "Retail and online stores",
    ],
    localNote:
      "Tourist demand in Cape Town shifts through the year. We set your site up so seasonal offers, opening hours and booking links are simple to change, without needing to call a developer for every update.",
    faqs: [
      {
        q: "Can my website work for both local and international visitors?",
        a: "Yes. We structure the site and its on-page SEO around the searches your real customers use, whether that is a visitor abroad looking for a guest house in Sea Point or a local looking for a service nearby, and we keep pages light so they load well on mobile data.",
      },
      {
        q: "Do you work with Cape Town clients remotely?",
        a: "Yes. The strategy call, design feedback and launch can all be handled online through video calls, email and WhatsApp, so there is no need to travel to meet us.",
      },
      {
        q: "Can you build an online store for my Cape Town business?",
        a: "Yes. E-commerce sites are available on our Advanced plan, including payment integrations. We scope and quote these after a call.",
      },
    ],
  },

  johannesburg: {
    name: "Johannesburg",
    province: "Gauteng",
    description:
      "Affordable website design and SEO for Johannesburg businesses. Fast, mobile-friendly websites built to rank locally and generate enquiries.",
    intro:
      "Johannesburg is South Africa's largest commercial hub, and local search competition is tough. Searches like 'accountant in Sandton' or 'electrician in Randburg' are won by sites that are clear about where they operate and what they offer. We build Johannesburg business websites around that: a page for each service, clear area signals, fast loading and an obvious way to get in touch.",
    areas: [
      "Sandton",
      "Rosebank",
      "Randburg",
      "Fourways",
      "Bryanston",
      "Braamfontein",
      "Midrand",
      "Melville",
    ],
    industries: [
      "Professional services and finance",
      "Property and construction",
      "Retail and e-commerce",
      "Logistics and distribution",
      "Medical and wellness practices",
      "Trades and home services",
    ],
    localNote:
      "Johannesburg customers often search by suburb. Where it makes sense, we create genuine service-area content rather than one generic page, so your business is relevant to the neighbourhoods you actually serve.",
    faqs: [
      {
        q: "Can my Johannesburg business rank for specific suburbs?",
        a: "Often, yes, if the content is genuinely useful. We focus on pages that describe real services in the areas you cover, rather than copy-and-paste suburb pages, which search engines tend to ignore.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Technical SEO and Google indexing are set up at launch, but ranking in a competitive market like Johannesburg usually takes a few months of consistent content and updates. We will be upfront about timelines and will not promise specific positions.",
      },
      {
        q: "Do you offer support after the site goes live?",
        a: "Yes. Our packages include post-launch support, and ongoing development and updates are available for businesses that want a long-term partner.",
      },
    ],
  },

  durban: {
    name: "Durban",
    province: "KwaZulu-Natal",
    description:
      "Website design and SEO for Durban businesses. Mobile-friendly sites with WhatsApp and call buttons that turn local searches into enquiries.",
    intro:
      "Durban businesses serve a mix of residents, holidaymakers and trade connected to South Africa's busiest container port. Whether you run a guest house in Umhlanga, a workshop in Pinetown or a practice in Berea, customers will look you up on their phones before they call. We build fast, mobile-friendly websites for Durban businesses that make it easy to find you, trust you and get in touch.",
    areas: [
      "Umhlanga",
      "Durban North",
      "Berea",
      "Morningside",
      "Westville",
      "Pinetown",
      "Ballito",
      "Musgrave",
    ],
    industries: [
      "Tourism and accommodation",
      "Import, export and logistics",
      "Manufacturing and industrial suppliers",
      "Restaurants and hospitality",
      "Healthcare and wellness",
      "Property",
    ],
    localNote:
      "Many customers browse on mobile data, so we keep pages light and quick. WhatsApp and call buttons are built in so a customer can reach you with one tap.",
    faqs: [
      {
        q: "Can you add a booking or enquiry system for my Durban business?",
        a: "Yes. The Business package includes a booking or enquiry system, and WhatsApp and call buttons can be added to any package.",
      },
      {
        q: "I already have a Facebook page. Do I still need a website?",
        a: "A Facebook page helps, but a website is something you own. It can rank on Google for your services and gives customers a professional place to check you out before they contact you.",
      },
      {
        q: "Can I use my own .co.za domain?",
        a: "Yes. We help you register or connect a domain such as yourbusiness.co.za and set up the hosting to go with it.",
      },
    ],
  },

  pretoria: {
    name: "Pretoria",
    province: "Gauteng",
    description:
      "Professional website design for Pretoria businesses. Clean, fast, SEO-ready websites that build credibility with new clients.",
    intro:
      "Pretoria's business community is shaped by the capital city: consultancies and contractors working with larger organisations, engineering and technical firms, legal and professional practices, and the education sector around its universities. Clients in these fields look for credibility first. We design Pretoria business websites that are clean, fast and clear about who you are, what you do and how to reach you.",
    areas: [
      "Centurion",
      "Menlyn",
      "Hatfield",
      "Waterkloof",
      "Brooklyn",
      "Lynnwood",
      "Montana",
      "Arcadia",
    ],
    industries: [
      "Consulting and corporate services",
      "Engineering and technical services",
      "Legal and accounting practices",
      "Education and training providers",
      "Healthcare practices",
      "Construction and property",
    ],
    localNote:
      "For firms that sell to larger organisations, your website is often checked before a first meeting. We focus on clear service descriptions, company details and contact information that make that check easy.",
    faqs: [
      {
        q: "Can you help my practice look more credible online?",
        a: "Yes. We focus on clean design, clear service pages, company details and consistent contact information, which together support trust with new clients.",
      },
      {
        q: "Do you build custom features such as client portals?",
        a: "Our Advanced plan covers custom dashboards, admin panels, payments and API integrations. Scope and price are agreed after a call.",
      },
      {
        q: "Will people searching in Pretoria and Centurion find my site?",
        a: "We set up the local SEO fundamentals: page structure, headings, speed and Google indexing, so search engines understand where you operate. Rankings depend on competition and content, and we do not promise specific positions.",
      },
    ],
  },

  roodepoort: {
    name: "Roodepoort",
    province: "Gauteng",
    description:
      "Affordable website design for Roodepoort and West Rand businesses. Simple, fast, Google-ready sites that bring in local enquiries.",
    intro:
      "Roodepoort businesses are often the first call for people on the West Rand: tradespeople, workshops, schools, practices, shops and service providers. Most customers look you up on their phone first, and a website you own is more dependable than a social media page alone. We build fast, mobile-friendly sites for Roodepoort businesses with your services, areas and contact details clearly shown, at a price small businesses can afford.",
    areas: [
      "Florida",
      "Constantia Kloof",
      "Weltevreden Park",
      "Little Falls",
      "Wilgeheuwel",
      "Ruimsig",
      "Strubens Valley",
      "Discovery",
    ],
    industries: [
      "Trades and construction",
      "Motor and workshop services",
      "Light industrial and manufacturing",
      "Schools, childcare and training",
      "Local shops and retail",
      "Medical and wellness practices",
    ],
    localNote:
      "We keep Roodepoort packages simple: a clear site, your services and areas, a contact form, a WhatsApp button and a Google-ready setup, so you can start getting enquiries without a large budget.",
    faqs: [
      {
        q: "Is there a package for a small business that just needs to get online?",
        a: "Yes. The Starter package covers a 3 to 5 page site, domain and hosting setup, basic SEO, and contact options such as WhatsApp and call buttons.",
      },
      {
        q: "Do you serve the wider West Rand?",
        a: "Yes. We build for businesses across the West Rand and the rest of Gauteng, and your site can list every area you cover.",
      },
      {
        q: "What do I need to provide to get started?",
        a: "Mostly your business details, your services, photos, and any logo or colours you already use. If you do not have everything yet, we will go through what is needed on the strategy call.",
      },
    ],
  },
};

export function getCity(slug: string): City | undefined {
  return Object.prototype.hasOwnProperty.call(cities, slug)
    ? cities[slug]
    : undefined;
}
