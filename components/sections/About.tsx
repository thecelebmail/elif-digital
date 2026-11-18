export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center max-w-4xl mx-auto py-24 px-6 text-center scroll-mt-24"
    >
      <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
        About Elif Digital
      </h2>

      <p className="text-gray-400 mb-6 text-lg leading-relaxed">
        Elif Digital is a digital infrastructure partner for modern businesses.
        We are a registered South African company, trading as Elif Technologies
        (Pty) Ltd., that provides web development, hosting, and ongoing support
        services to small and medium-sized businesses. We design, build, and
        manage scalable online systems that help companies establish authority,
        generate leads, and operate efficiently.
      </p>

      <p className="text-gray-400 mb-6 leading-relaxed">
        From custom web platforms and directory ecosystems to API integrations
        and ongoing support retainers, we provide structured digital solutions
        for businesses that don’t have in-house technical teams.
      </p>

      <p className="text-gray-400 leading-relaxed">
        Our mission is simple: build reliable systems, optimise performance, and
        ensure your digital presence grows with your business.
      </p>
    </section>
  );
}
