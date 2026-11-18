"use client";

const plans = [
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
    price: "From R7,500",
    desc: "Ideal for growing businesses that need more functionality and visibility.",
    features: [
      "5–10 page custom website",
      "Everything in Starter plan",
      "Advanced UI/UX design",
      "SEO optimisation (on-page)",
      "Google indexing setup",
      "Speed & performance optimisation",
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
];

export default function Pricing() {
  // Tells the contact form which plan was chosen so it can pre-fill the message.
  const selectPlan = (plan: string) => {
    window.dispatchEvent(new CustomEvent("select-plan", { detail: plan }));
  };

  return (
    <section
      id="pricing"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">Pricing</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col"
          >
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="text-indigo-400 text-2xl mt-4">{plan.price}</p>
            <p className="text-gray-400 text-sm mt-3">{plan.desc}</p>

            <ul className="mt-6 space-y-2 text-gray-300 text-sm flex-1">
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={() => selectPlan(plan.name)}
              className="mt-8 block text-center bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-xl font-medium"
            >
              {plan.name === "Advanced" ? "Request a quote" : "Get started"}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
