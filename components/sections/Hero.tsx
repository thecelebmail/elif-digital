import CTA from "../CTA";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center text-center max-w-4xl mx-auto px-6 scroll-mt-24"
    >
      <h1 className="text-5xl font-bold mb-6">
        Get Your Business Online — The Right Way
      </h1>

      <p className="text-xl text-gray-300 mb-8">
        We build your website, manage everything, and help customers find you online.
      </p>

      <CTA />
    </section>
  );
}