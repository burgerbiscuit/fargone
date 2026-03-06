import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-white/90 backdrop-blur-sm border-b border-black/5">
        <Link href="/" className="sans text-xs tracking-[0.3em] uppercase font-medium">Fargone</Link>
        <div className="flex items-center gap-8">
          <Link href="/trips" className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">Trips</Link>
          <Link href="/about" className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">About</Link>
          <a href="https://tiktok.com/@fargonetour" target="_blank" rel="noopener noreferrer"
            className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">TikTok</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        <img
          src="https://assets.tourhero.com/9lvovzkm6wotlveoqgn93kxct30o"
          alt="Climbing in Krabi Thailand"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-6">
          <p className="sans text-xs tracking-[0.4em] uppercase mb-6 text-white/60">Small group adventure trips</p>
          <h1 className="text-5xl md:text-7xl font-light tracking-widest uppercase leading-tight mb-6">
            Fargone
          </h1>
          <p className="sans text-base md:text-lg text-white/75 max-w-lg tracking-wide leading-relaxed">
            Trips for people who move.<br />Limestone cliffs, jungle trails, open ocean.
          </p>
          <Link href="/trips"
            className="sans mt-10 text-xs tracking-widest uppercase border border-white/70 px-8 py-4 hover:bg-white hover:text-black transition-colors">
            View Trips
          </Link>
        </div>
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div className="w-px h-12 bg-white/30" />
        </div>
      </section>

      {/* Current trips teaser */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="sans text-xs tracking-[0.3em] uppercase text-neutral-400 mb-12 text-center">December 2026 · Thailand</p>
          <div className="grid md:grid-cols-2 gap-6">

            <Link href="/trips/krabi" className="group block">
              <div className="relative overflow-hidden aspect-[4/5]">
                <img src="https://assets.tourhero.com/jb9yz0z4o6neo8fvnbpjuv83wsnz"
                  alt="Climbing in Krabi" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <p className="sans text-[10px] tracking-[0.3em] uppercase text-white/60 mb-1">Dec 2–8 · Krabi</p>
                  <h2 className="text-2xl font-light tracking-widest uppercase">Cliff Hangers</h2>
                  <p className="sans text-sm text-white/70 mt-1">Deep water soloing · Railay · Tonsai</p>
                </div>
              </div>
            </Link>

            <Link href="/trips/chiang-mai" className="group block">
              <div className="relative overflow-hidden aspect-[4/5]">
                <img src="https://assets.tourhero.com/zsrcjhs4rculuktczhco2gq6njw6"
                  alt="Chiang Mai adventure" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <p className="sans text-[10px] tracking-[0.3em] uppercase text-white/60 mb-1">Dec 11–17 · Chiang Mai</p>
                  <h2 className="text-2xl font-light tracking-widest uppercase">Thai Hard</h2>
                  <p className="sans text-sm text-white/70 mt-1">Jungle climbing · Waterfalls · Temples</p>
                </div>
              </div>
            </Link>

          </div>

          <div className="mt-8 p-6 border border-neutral-100 text-center">
            <p className="sans text-xs text-neutral-500 tracking-wide">
              Both trips run back-to-back — Dec 2 to Dec 17.
              Two weeks in Thailand for <span className="text-black font-medium">$6,057</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 bg-neutral-50">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-neutral-700 italic">
            "The best trips are shaped by the people you climb with."
          </p>
          <div className="mt-8 w-12 h-px bg-neutral-300 mx-auto" />
          <p className="sans text-xs tracking-widest uppercase text-neutral-400 mt-6">Tasha & Callum</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="sans text-xs tracking-[0.3em] uppercase text-neutral-400 mb-4">Follow the journey</h2>
        <a href="https://tiktok.com/@fargonetour" target="_blank" rel="noopener noreferrer"
          className="sans text-sm tracking-widest uppercase border border-black px-8 py-4 hover:bg-black hover:text-white transition-colors inline-block">
          @fargonetour on TikTok
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-100 py-8 px-6 flex items-center justify-between">
        <p className="sans text-xs text-neutral-400 tracking-widest uppercase">Fargone</p>
        <p className="sans text-xs text-neutral-400">© 2026</p>
      </footer>

    </main>
  )
}
