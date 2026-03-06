import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cliff Hangers — Climbing in Krabi | Dec 2–8 2026 | Fargone',
  description: 'A 7-day small group climbing trip to Krabi, Thailand. Tonsai Beach, Railay Beach, and a full day of deep water soloing. Dec 2–8 2026. All gear included.',
  keywords: ['Krabi climbing trip 2026', 'deep water soloing Krabi', 'Railay Beach climbing', 'Tonsai climbing group trip', 'Thailand rock climbing tour', 'small group climbing Krabi'],
}

const ITINERARY = [
  { day: 1, date: 'Dec 2', title: 'Arrive', desc: 'Land at Krabi International. Group transfer to Ao Nang. Check in. Free night.' },
  { day: 2, date: 'Dec 3', title: 'Tonsai Beach', desc: 'Longtail to Tonsai. Full day limestone sport climbing. Lunch included. Return to hotel.' },
  { day: 3, date: 'Dec 4', title: 'Railay', desc: 'Boat to Railay Beach. Iconic sea-facing limestone routes. Optional scenic viewpoints. Return by evening.' },
  { day: 4, date: 'Dec 5', title: 'Free Day', desc: 'Rest, explore Ao Nang, swim, or arrange your own adventure.' },
  { day: 5, date: 'Dec 6', title: 'Deep Water Solo', desc: 'Private boat along the Krabi coastline. Climb sea-facing walls and jump. No ropes. Open ocean. Lunch included.' },
  { day: 6, date: 'Dec 7', title: 'Free + Farewell', desc: 'Explore Ao Nang markets. Farewell dinner together.' },
  { day: 7, date: 'Dec 8', title: 'Depart', desc: 'Breakfast. Group transfer to Krabi International Airport.' },
]

export default function KrabiTrip() {
  return (
    <main className="min-h-screen bg-white pt-20">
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
      <section className="relative h-[65vh] overflow-hidden">
        <img src="https://assets.tourhero.com/9lvovzkm6wotlveoqgn93kxct30o"
          alt="Deep water soloing Krabi Thailand" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 px-8 max-w-5xl mx-auto w-full">
          <p className="sans text-[10px] tracking-[0.3em] uppercase text-white/60 mb-2">Dec 2–8, 2026 · Krabi, Thailand</p>
          <h1 className="text-4xl md:text-6xl font-light tracking-widest uppercase text-white mb-3">Cliff Hangers</h1>
          <p className="sans text-base text-white/70 max-w-lg">Chalk on your hands. Salt in your hair. Limestone cliffs above the sea.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">

          {/* Main content */}
          <div className="md:col-span-2 space-y-12">
            {/* About */}
            <div>
              <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">The Trip</p>
              <p className="text-base leading-relaxed text-neutral-700 mb-4">
                By the end of this week, chalk will stain your hands, salt will cling to your hair, and the limestone cliffs of southern Thailand will feel like old friends. From Krabi's turquoise waters to the overhanging routes of Railay and Tonsai, each day lifts you higher — literally and figuratively.
              </p>
              <p className="text-base leading-relaxed text-neutral-700">
                Whether you're a seasoned climber chasing the next send or a curious adventurer ready to rope in for the first time — this is your playground of stone and sea. It ends with stronger arms, better stories, and a crew that feels like family.
              </p>
            </div>

            {/* Itinerary */}
            <div>
              <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-6">Day by Day</p>
              <div className="space-y-0">
                {ITINERARY.map((d, i) => (
                  <div key={i} className="flex gap-6 py-5 border-b border-neutral-100 last:border-0">
                    <div className="flex-shrink-0 w-16">
                      <p className="sans text-[10px] tracking-widest uppercase text-neutral-400">Day {d.day}</p>
                      <p className="sans text-xs text-neutral-500">{d.date}</p>
                    </div>
                    <div>
                      <p className="sans text-sm font-medium tracking-wide uppercase mb-1">{d.title}</p>
                      <p className="sans text-sm text-neutral-500 leading-relaxed">{d.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Included */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Included</p>
                <ul className="space-y-2 sans text-sm text-neutral-600">
                  {['6 nights hotel in Ao Nang', 'Daily breakfast', 'Lunch days 2, 3, 5', 'Farewell dinner', 'All guided climbing sessions', 'Longtail boat transfers', 'Private boat for DWS day', 'Harness, rope, helmet', 'Group airport transfers'].map(i => (
                    <li key={i} className="flex items-start gap-2"><span className="text-neutral-300 mt-0.5">—</span>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Not Included</p>
                <ul className="space-y-2 sans text-sm text-neutral-500">
                  {['Flights', 'Travel insurance (required)', 'Personal climbing gear (shoes, chalk)', 'Meals not listed', 'Personal expenses'].map(i => (
                    <li key={i} className="flex items-start gap-2"><span className="text-neutral-300 mt-0.5">—</span>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="border border-neutral-200 p-6 sticky top-28">
              <div className="space-y-4 mb-6">
                {[
                  { label: 'Dates', value: 'Dec 2–8, 2026' },
                  { label: 'Duration', value: '7 days · 6 nights' },
                  { label: 'Location', value: 'Krabi, Thailand' },
                  { label: 'Level', value: 'Strenuous' },
                  { label: 'Group Size', value: 'Max 14' },
                  { label: 'Price', value: '$3,000 / person' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-baseline border-b border-neutral-50 pb-3 last:border-0">
                    <p className="sans text-[10px] tracking-widest uppercase text-neutral-400">{label}</p>
                    <p className="sans text-sm text-right">{value}</p>
                  </div>
                ))}
              </div>
              <a href="https://www.tourhero.com/en/epic-adventures/thailand/cliff-hangers-climbing-in-krabi-with-tasha-and-callum-419337939"
                target="_blank" rel="noopener noreferrer"
                className="sans block text-center text-xs tracking-widest uppercase bg-black text-white px-6 py-4 hover:bg-neutral-800 transition-colors w-full">
                Reserve on TourHero
              </a>
              <p className="sans text-[10px] text-neutral-400 text-center mt-3">Pay later with Affirm or Klarna</p>
            </div>

            <div className="border border-neutral-100 p-6 text-center">
              <p className="sans text-[10px] tracking-widest uppercase text-neutral-400 mb-2">Also Available</p>
              <Link href="/trips/chiang-mai" className="sans text-sm tracking-wide hover:opacity-60 transition-opacity">
                Thai Hard — Chiang Mai<br />
                <span className="text-neutral-400 text-xs">Dec 11–17</span>
              </Link>
            </div>
          </div>

        </div>
      </div>

      <footer className="border-t border-neutral-100 py-8 px-6 flex items-center justify-between">
        <p className="sans text-xs text-neutral-400 tracking-widest uppercase">Fargone</p>
        <p className="sans text-xs text-neutral-400">© 2026</p>
      </footer>
    </main>
  )
}
