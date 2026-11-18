const highlights = [
  {
    title: "Professional Business Websites",
    text: "Custom websites designed to build trust, showcase your services, and help your business stand out online.",
  },
  {
    title: "SEO & Google Visibility",
    text: "We optimise your website for search engines so customers can find your business when searching for services near them.",
  },
  {
    title: "Mobile-Friendly & Fast",
    text: "Responsive websites that work perfectly on phones, tablets, and desktops with fast loading speeds.",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center text-center max-w-5xl mx-auto px-6 pt-28 pb-16 scroll-mt-24"
    >
      <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
        Professional Web Design & SEO Services
      </p>

      <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
        Website Design for Small Businesses That Want More Customers
      </h1>

      <p className="text-lg md:text-2xl font-semibold text-gray-200 mb-6">
        Modern Websites, SEO Optimisation & Online Growth Solutions
      </p>

      <p className="text-base md:text-xl text-gray-300 leading-relaxed mb-8">
        Your customers are searching online every day. Without a professional
        website, your business is missing valuable traffic, leads, and sales.
        We help small businesses build fast, mobile-friendly websites that rank
        on Google, attract local customers, and turn visitors into paying
        clients.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <a
          href="#book"
          className="bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-3 rounded-xl font-medium"
        >
          Book a free strategy call
        </a>
        <a
          href="#pricing"
          className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white/5"
        >
          View pricing
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-6 text-left mb-10">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
          >
            <h2 className="text-xl font-semibold mb-3">{item.title}</h2>
            <p className="text-gray-400">{item.text}</p>
          </div>
        ))}
      </div>

      <p className="text-lg text-gray-300 max-w-3xl mx-auto">
        Whether you own a local business, startup, restaurant, guest house,
        online store, or service company, we create affordable websites that
        help grow your brand and increase customer inquiries.
      </p>
    </section>
  );
}
