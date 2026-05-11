//import CTA from "../CTA";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center text-center max-w-5xl mx-auto px-6 scroll-mt-24"
    >
      <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
        Professional Web Design & SEO Services
      </p>

      <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
        Website Design for Small Businesses That Want More Customers
      </h1>

      <h2 className="text-2xl md:text-3xl font-semibold text-gray-200 mb-6">
        Modern Websites, SEO Optimization & Online Growth Solutions
      </h2>

      <p className="text-xl text-gray-300 leading-relaxed mb-8">
        Your customers are searching online every day. Without a professional
        website, your business is missing valuable traffic, leads, and sales.
        We help small businesses build fast, mobile-friendly websites that rank
        on Google, attract local customers, and turn visitors into paying
        clients.
      </p>

      <div className="grid md:grid-cols-3 gap-6 text-left mb-10">
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-xl font-semibold mb-3">
            Professional Business Websites
          </h3>
          <p className="text-gray-400">
            Custom websites designed to build trust, showcase your services,
            and help your business stand out online.
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-xl font-semibold mb-3">
            SEO & Google Visibility
          </h3>
          <p className="text-gray-400">
            We optimize your website for search engines so customers can find
            your business when searching for services near them.
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-xl font-semibold mb-3">
            Mobile-Friendly & Fast
          </h3>
          <p className="text-gray-400">
            Responsive websites that work perfectly on phones, tablets, and
            desktops with fast loading speeds.
          </p>
        </div>
      </div>

      <p className="text-lg text-gray-300 max-w-3xl mx-auto">
        Whether you own a local business, startup, restaurant, guest house,
        online store, or service company, we create affordable websites that
        help grow your brand and increase customer inquiries.
      </p>

      {/* <CTA /> */}
    </section>
  );
}