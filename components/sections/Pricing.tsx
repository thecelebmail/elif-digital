"use client";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">
        Pricing
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
    name: "Starter",
    price: "From R3,500",
    desc: "Perfect for small businesses getting online for the first time.",
    features: [
      "3–5 page professional website",
      "Mobile-friendly responsive design",
      "Domain setup (yourbusiness.co.za)",
      "Hosting setup & configuration",
      "Basic SEO setup (Google-ready)",
      "Contact form integration",
      "WhatsApp / call button integration",
      "1 round of revisions",
      "Launch support",
    ],
  },
  {
    name: "Business",
    price: "From R9,000",
    desc: "Ideal for growing businesses that need more functionality and visibility.",
    features: [
      "5–10 page custom website",
      "Everything in Starter plan",
      "Advanced UI/UX design",
      "SEO optimization (on-page)",
      "Google indexing setup",
      "Speed & performance optimization",
      "Blog or content section",
      "Booking or enquiry system",
      "2–3 rounds of revisions",
      "Post-launch support",
    ],
  },
  {
    name: "Advanced",
    price: "Custom",
    desc: "For businesses that need custom features, integrations, or full digital management.",
    features: [
      "Fully custom website or platform",
      "Payment integrations",
      "API integrations",
      "Custom dashboards / admin panels",
      "Ongoing development & updates",
      "Technical consulting",
      "Full SEO setup & strategy",
      "Priority support",
      "Long-term digital partnership",
    ],
  },
        ].map((plan) => (
          <div
            key={plan.name}
            className="p-8 rounded-2xl bg-white/5 border border-white/10"
          >
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="text-indigo-400 text-2xl mt-4">
              {plan.price}
            </p>
            <p className="text-white text-2xl mt-4">
                {plan.desc}
            </p>
           <ul className="mt-6 space-y-2 text-gray-300 text-sm">
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}