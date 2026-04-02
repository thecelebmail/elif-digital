export default function Book() {
  return (
    <section
      id="book"
      className="max-w-4xl mx-auto px-6 py-24 text-center scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-6">
        Book a Free Strategy Call
      </h2>

      <iframe
        src="https://cal.com/daweti-strategy-call"
        width="100%"
        height="600"
      />
    </section>
  );
}