import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Trips | Fargone — Adventure Travel Thailand 2026',
  description: 'Small group climbing and adventure trips in Thailand, December 2026. Krabi deep water soloing and Chiang Mai jungle climbing with Tasha & Callum.',
  keywords: ['climbing trip Thailand 2026', 'Krabi group climbing trip', 'deep water soloing group', 'Chiang Mai climbing trip', 'adventure travel Thailand', 'small group adventure tours'],
}

export default function TripsPage() {
  return (
    <main className="min-h-screen bg-white pt-20">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-white/90 backdrop-blur-sm border-b border-black/5">
        <Link href="/" className="sans text-xs tracking-[0.3em] uppercase font-medium">Fargone</Link>
        <div className="flex items-center gap-8">
          <Link href="/trips" className="sans text-xs tracking-widest uppercase text-black transition-colors">Trips</Link>
          <Link href="/about" className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">About</Link>
          <a href="https://tiktok.com/@fargonetour" target="_blank" rel="noopener noreferrer"
            className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">TikTok</a>
        </div>
      </nav>

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <p className="sans text-xs tracking-[0.3em] uppercase text-neutral-400 mb-3">December 2026 · Thailand</p>
          <h1 className="sans text-3xl font-light tracking-widest uppercase">Upcoming Trips</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Krabi */}
          <div>
            <Link href="/trips/krabi" className="group block">
              <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <img src="https://assets.tourhero.com/jb9yz0z4o6neo8fvnbpjuv83wsnz"
                  alt="Climbing in Railay Beach Krabi Thailand"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="sans text-[9px] tracking-widest uppercase bg-white text-black px-2.5 py-1">Strenuous</span>
                </div>
              </div>
            </Link>
            <p className="sans text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-1">Dec 2–8 · Krabi, Thailand</p>
            <Link href="/trips/krabi">
              <h2 className="sans text-xl font-light tracking-widest uppercase mb-3 hover:opacity-60 transition-opacity">Cliff Hangers</h2>
            </Link>
            <p className="text-sm text-neutral-600 leading-relaxed mb-4 italic">
              Chalk on your hands. Salt in your hair. Limestone cliffs above the sea.
            </p>
            <p className="sans text-sm text-neutral-500 leading-relaxed mb-6">
              Seven days climbing Tonsai and Railay — walls that rise from turquoise water, only reachable by longtail boat. Ends with a full day of deep water soloing off a private boat.
            </p>
            <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
              <div>
                <p className="sans text-xs text-neutral-400">From</p>
                <p className="sans text-lg font-light">$3,000 <span className="text-xs text-neutral-400">/ person</span></p>
              </div>
              <Link href="/trips/krabi"
                className="sans text-[10px] tracking-widest uppercase border border-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors">
                View Trip
              </Link>
            </div>
          </div>

          {/* Chiang Mai */}
          <div>
            <Link href="/trips/chiang-mai" className="group block">
              <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <img src="https://assets.tourhero.com/zsrcjhs4rculuktczhco2gq6njw6"
                  alt="Chiang Mai Thailand climbing and hiking"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="sans text-[9px] tracking-widest uppercase bg-white text-black px-2.5 py-1">Moderate</span>
                </div>
              </div>
            </Link>
            <p className="sans text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-1">Dec 11–17 · Chiang Mai, Thailand</p>
            <Link href="/trips/chiang-mai">
              <h2 className="sans text-xl font-light tracking-widest uppercase mb-3 hover:opacity-60 transition-opacity">Thai Hard</h2>
            </Link>
            <p className="text-sm text-neutral-600 leading-relaxed mb-4 italic">
              Limestone cliffs in the jungle. Ancient temples. Hidden waterfalls.
            </p>
            <p className="sans text-sm text-neutral-500 leading-relaxed mb-6">
              A week in Thailand's rugged north — limestone climbing in mountain jungle, waterfall hiking, and the culture and markets of Chiang Mai's Old City. Active and immersive.
            </p>
            <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
              <div>
                <p className="sans text-xs text-neutral-400">From</p>
                <p className="sans text-lg font-light">$3,057 <span className="text-xs text-neutral-400">/ person</span></p>
              </div>
              <Link href="/trips/chiang-mai"
                className="sans text-[10px] tracking-widest uppercase border border-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors">
                View Trip
              </Link>
            </div>
          </div>
        </div>

        {/* Back to back */}
        <div className="mt-16 p-10 bg-neutral-50 text-center">
          <p className="sans text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-3">Dec 2–17 · 16 Days</p>
          <h3 className="sans text-xl font-light tracking-widest uppercase mb-4">Do Both</h3>
          <p className="sans text-sm text-neutral-500 max-w-md mx-auto leading-relaxed mb-6">
            The trips run back-to-back with a free weekend in between. Fly Krabi → Chiang Mai on Dec 9.
            Two completely different experiences. One unforgettable December.
          </p>
          <p className="sans text-xl font-light mb-6">$6,057 total</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.tourhero.com/en/epic-adventures/thailand/cliff-hangers-climbing-in-krabi-with-tasha-and-callum-419337939"
              target="_blank" rel="noopener noreferrer"
              className="sans text-xs tracking-widest uppercase bg-black text-white px-8 py-3.5 hover:bg-neutral-800 transition-colors">
              Book Krabi
            </a>
            <a href="https://www.tourhero.com/en/epic-adventures/thailand/thai-hard-climb-hike-and-discover-with-tasha-callum-450399634"
              target="_blank" rel="noopener noreferrer"
              className="sans text-xs tracking-widest uppercase border border-black px-8 py-3.5 hover:bg-black hover:text-white transition-colors">
              Book Chiang Mai
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-100 py-8 px-6 flex items-center justify-between mt-16">
        <p className="sans text-xs text-neutral-400 tracking-widest uppercase">Fargone</p>
        <p className="sans text-xs text-neutral-400">© 2026</p>
      </footer>
    </main>
  )
}
