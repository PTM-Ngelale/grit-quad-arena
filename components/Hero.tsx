export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-grit-black overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/biking-in-motion.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-grit-black/65" />
      </div>

      {/* Giant GRIT watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-display text-white/5 leading-none"
          style={{ fontSize: '35vw' }}
        >
          GRIT
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-6xl mx-auto px-6 py-32">

        <h1 className="font-display leading-none mb-8">
          <span className="block text-grit-white text-7xl md:text-[10rem]">RIDE!</span>
          <span className="block text-grit-white text-7xl md:text-[10rem]">FEEL THE</span>
          <span className="block text-grit-orange text-7xl md:text-[10rem]">GRIT.</span>
        </h1>

        <p className="font-body text-grit-white/70 text-lg max-w-md mb-12">
          Quad biking, archery and gel blaster battles in Eleme, Port Harcourt. Rides from ₦6,000.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="/booking" className="grit-btn font-body font-semibold px-8 py-4 text-base">
            Book a Ride
          </a>
          <a
            href="/#pricing"
            className="font-body font-semibold px-8 py-4 text-base text-grit-white border border-grit-white/40 hover:border-grit-white transition-colors"
          >
            See prices
          </a>
        </div>
      </div>

      {/* Bottom info strip */}
      <div className="relative z-10 border-t border-white/10 py-3">
        <p className="font-body text-grit-muted text-xs text-center tracking-wide">
          Open:{' '}
          <span className="text-grit-white/80">Fri &amp; Sat · 10am – 6pm</span>
          {' · '}
          <span className="text-grit-white/80">Eleme</span>, Port Harcourt, Rivers State
        </p>
      </div>
    </section>
  )
}
