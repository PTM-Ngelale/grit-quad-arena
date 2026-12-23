import Image from 'next/image'

const otherActivities = [
  {
    title: 'Archery',
    description: 'Draw, aim and release with our team guiding you. No experience needed.',
    price: 'From ₦4,000',
    image: '/images/archery-stance.jpg',
    imageAlt: 'A guest drawing a bow at the GRIT archery range',
  },
  {
    title: 'Gel Blasters',
    description: 'Squad up and take cover. A fast team battle for groups, birthdays and corporate outings.',
    price: 'From ₦5,000',
    image: '/images/jell-blast-1.jpg',
    imageAlt: 'A player taking aim in the gel blasters arena',
  },
]

const trackModes = [
  {
    title: 'Timed Laps',
    description: 'Race the clock, post your best time and challenge your crew.',
    image: '/images/timed-laps.jpg',
  },
  {
    title: 'Stunts',
    description: 'Supervised drifts and sharp corners for confident riders.',
    image: '/images/stunts.jpg',
  },
]

export default function Experiences() {
  return (
    <section id="experiences" className="py-24 md:py-32 bg-grit-grey">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-grit-white text-5xl md:text-7xl leading-none mb-12">
          Choose Your Ride
        </h2>

        {/* Quad biking leads */}
        <div data-reveal className="opacity-0-init grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 md:items-center mb-16">
          <div className="relative aspect-[4/3] overflow-hidden md:col-span-3">
            <Image
              src="/images/biking-in-motion.jpg"
              alt="A rider kicking up dust on the GRIT track"
              fill
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-cover object-center"
            />
          </div>
          <div className="md:col-span-2">
            <h3 className="font-display text-grit-white text-5xl md:text-6xl leading-none mb-4">Quad Biking</h3>
            <p className="font-body text-grit-white/70 text-base leading-relaxed mb-4">
              Hop on a real quad bike and hit the dirt, from a quick 5-minute blast to a full 30-minute session. Helmet and
              briefing included.
            </p>
            <p className="font-display text-grit-sand text-3xl leading-none mb-8">From ₦6,000</p>
            <a href="/booking" className="grit-btn font-body font-semibold px-8 py-4 text-base">
              Book a Ride
            </a>
          </div>
        </div>

        {/* Archery and gel blasters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 mb-16">
          {otherActivities.map((act) => (
            <div key={act.title} data-reveal className="opacity-0-init">
              <div className="relative aspect-[3/2] overflow-hidden mb-5">
                <Image
                  src={act.image}
                  alt={act.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex items-baseline justify-between gap-6 mb-2">
                <h3 className="font-display text-grit-white text-4xl leading-none">{act.title}</h3>
                <p className="font-display text-grit-sand text-2xl leading-none whitespace-nowrap">{act.price}</p>
              </div>
              <p className="font-body text-grit-white/70 text-base leading-relaxed max-w-md">{act.description}</p>
            </div>
          ))}
        </div>

        {/* The whole arena as a live 3D model (public/3d/grit-quad.html, by NanoTek): loads lazily, animates only on screen */}
        <div
          data-reveal
          className="opacity-0-init relative aspect-[4/5] sm:aspect-video overflow-hidden bg-grit-black border border-grit-white/10 mb-16"
        >
          <iframe
            src="/3d/grit-quad.html"
            title="3D model of the GRIT arena: the tyre-fenced quad track, the lounge, the archery range and the gel blasters arena"
            loading="lazy"
            className="absolute inset-0 w-full h-full border-0"
          />
          <span className="absolute top-3 left-3 font-body text-xs font-bold text-grit-white bg-grit-orange px-2 py-1 pointer-events-none">
            THE ARENA
          </span>
        </div>

        {/* Track modes: the posters already carry the title, so the text sits below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 mb-12">
          {trackModes.map((mode) => (
            <div key={mode.title} data-reveal className="opacity-0-init">
              <div className="relative aspect-[3/2] overflow-hidden mb-4">
                <Image
                  src={mode.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
              <h3 className="sr-only">{mode.title}</h3>
              <p className="font-body text-grit-white/70 text-base leading-relaxed">{mode.description}</p>
            </div>
          ))}
        </div>

        <p className="font-body text-grit-white/70 text-base">
          Planning a birthday, corporate outing or private track day?{' '}
          <a href="/events" className="text-grit-sand hover:text-grit-white transition-colors underline underline-offset-4">
            See group events
          </a>
        </p>
      </div>
    </section>
  )
}
