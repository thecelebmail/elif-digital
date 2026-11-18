const steps = [
  {
    title: "Discovery",
    text: "A free strategy call to understand your business, your customers and your goals.",
  },
  {
    title: "Design",
    text: "We plan the pages and layout, then share a design for your feedback.",
  },
  {
    title: "Build",
    text: "We build a fast, mobile-friendly site with SEO basics and contact options built in.",
  },
  {
    title: "Launch",
    text: "Domain, hosting and Google indexing are set up, then your site goes live.",
  },
  {
    title: "Support",
    text: "Post-launch support and optional ongoing updates as your business grows.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">How It Works</h2>

      <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >
            <span className="text-indigo-400 font-semibold">Step {i + 1}</span>
            <h3 className="text-xl font-semibold mt-2 mb-2">{step.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
