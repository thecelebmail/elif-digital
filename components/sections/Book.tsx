export default function Book() {
  return (
    <section
      id="book"
      className="max-w-4xl mx-auto px-6 py-24 text-center scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-6">Book a Free Strategy Call</h2>
      <p className="text-gray-400 mb-8">
        Pick a time that suits you. We will talk through your business and which
        package fits, with no obligation.
      </p>

      <iframe
        src="https://cal.com/daweti-strategy-call"
        title="Book a free strategy call"
        loading="lazy"
        width="100%"
        height="600"
        className="w-full rounded-xl border-0"
      />
    </section>
  );
}
