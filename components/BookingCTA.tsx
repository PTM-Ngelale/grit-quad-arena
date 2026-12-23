export default function BookingCTA() {
  return (
    <section className="py-24 md:py-32 bg-grit-orange">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="font-display text-grit-white text-6xl md:text-8xl leading-none mb-6">
          Ready to Ride?
        </h2>
        <p className="font-body text-grit-white text-lg mb-10">
          Book your slot online, or just walk in.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="/booking"
            className="font-body font-semibold px-8 py-4 text-base bg-grit-black text-grit-white hover:bg-grit-grey transition-colors"
          >
            Book a Ride
          </a>
          <a
            href="https://wa.me/2348078591455"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body font-semibold px-8 py-4 text-base bg-grit-white text-grit-black hover:bg-grit-white/80 transition-colors"
          >
            WhatsApp Us
          </a>
        </div>

        <p className="font-body text-grit-white text-sm">
          Open Fridays &amp; Saturdays · 10am – 6pm
        </p>
      </div>
    </section>
  );
}
