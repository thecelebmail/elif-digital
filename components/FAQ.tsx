// components/FAQ.jsx

const faqs = [
  {
    question: "Why does my business need a website?",
    answer:
      "Most customers search online before contacting a business. A professional website helps your business appear on Google, build trust, and generate leads 24/7.",
  },
  {
    question: "Can I start with free website hosting?",
    answer:
      "Yes. Many small business websites with lower traffic can start on modern hosting platforms like Vercel and other cloud providers with little to no monthly hosting costs.",
  },
  {
    question: "How much does a small business website cost in South Africa?",
    answer:
      "Website pricing depends on the project size, number of pages, features, and integrations required. We offer affordable solutions for startups, local businesses, restaurants, guest houses, and online stores.",
  },
  {
    question: "Can my website appear on Google search results?",
    answer:
      "Yes. We implement SEO best practices including mobile optimization, fast loading speeds, metadata setup, and structured content to improve your visibility on Google.",
  },
  {
    question: "Do you build mobile-friendly websites?",
    answer:
      "Yes. All websites are responsive and optimized for mobile phones, tablets, and desktop devices.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Most small business websites can be completed within a few days to a few weeks depending on project requirements and content availability.",
  },
  {
    question: "Can I get a website for my restaurant, guest house, or local business?",
    answer:
      "Yes. We build websites for restaurants, guest houses, salons, printing businesses, online stores, local services, and many other industries.",
  },
  {
    question: "What happens if my business grows?",
    answer:
      "Your website and hosting can scale as your traffic and business needs grow. Additional features and premium hosting solutions can be added anytime.",
  },
  {
    question: "Do you offer SEO services?",
    answer:
      "Yes. We help businesses improve Google visibility through SEO setup, keyword optimization, fast websites, content structure, and local SEO strategies.",
  },
  {
    question: "Can customers contact me directly from the website?",
    answer:
      "Yes. Websites can include contact forms, WhatsApp integration, booking forms, quote requests, maps, and direct call buttons.",
  },
];

export default function FAQ() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-12 text-center">
        Frequently Asked Questions
      </h2>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {faq.question}
            </h3>

            <p className="text-gray-400 leading-relaxed">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}