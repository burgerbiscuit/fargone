import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Thai Hard — Climbing in Chiang Mai | Dec 11–17 2026 | Fargone',
  description: 'A 7-day small group climbing and adventure trip in Chiang Mai, Thailand. Jungle limestone climbing, waterfall hiking, temple exploration. Dec 11–17 2026.',
  keywords: ['Chiang Mai climbing trip 2026', 'Chiang Mai adventure tour', 'jungle climbing Thailand', 'Chiang Mai hiking group trip', 'Thailand adventure travel 2026', 'rock climbing Chiang Mai'],
}

const ITINERARY = [
  { day: 1, date: 'Dec 11', title: 'Arrive', desc: 'Fly into Chiang Mai (CNX). Group transfer to accommodation. Light neighborhood stroll. Free evening.' },
  { day: 2, date: 'Dec 12', title: 'Old City', desc: 'Guided Old City exploration — major temples, historic gates, local neighborhoods, cafes and markets. Lunch included.' },
  { day: 3, date: 'Dec 13', title: 'Climb', desc: 'Full-day guided limestone rock climbing. Single-pitch and optional multi-pitch routes in a forest and mountain setting. All gear and lunch included.' },
  { day: 4, date: 'Dec 14', title: 'Jungle + Waterfalls', desc: 'Easy hiking and swimming through waterfalls and jungle landscapes.' },
  { day: 5, date: 'Dec 15', title: 'Climb Again', desc: 'Half-day guided climbing session. New routes or skills focus. Lunch included.' },
  { day: 6, date: 'Dec 16', title: 'Countryside + Farewell', desc: 'Scenic countryside nature walk with local stops and viewpoints. Farewell dinner at a local restaurant.' },
  { day: 7, date: 'Dec 17', title: 'Depart', desc: 'Breakfast. Check out. Group transfer to Chiang Mai Airport (CNX).' },
]

export default function ChiangMaiTrip() {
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
        <img src="https://assets.tourhero.com/zsrcjhs4rculuktczhco2gq6njw6"
          alt="Chiang Mai Thailand adventure" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 px-8 max-w-5xl mx-auto w-full">
          <p className="sans text-[10px] tracking-[0.3em] uppercase text-white/60 mb-2">Dec 11–17, 2026 · Chiang Mai, Thailand</p>
          <h1 className="text-4xl md:text-6xl font-light tracking-widest uppercase text-white mb-3">Thai Hard</h1>
          <p className="sans text-base text-white/70 max-w-lg">Limestone cliffs in the jungle. Ancient temples. Hidden waterfalls.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">

          {/* Main content */}
          <div className="md:col-span-2 space-y-12">
            <div>
              <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">The Trip</p>
              <p className="text-base leading-relaxed text-neutral-700 mb-4">
                Picture yourself in Chiang Mai's rugged north, your days storied with movement — chalk-dusted fingers gripping ancient limestone, feet pounding jungle trails toward hidden waterfalls, sweat and serenity mixing beneath canopies alive with color and sound.
              </p>
              <p className="text-base leading-relaxed text-neutral-700">
                This is where nature pushes back, and you push harder. Designed for adrenaline seekers, nature lovers, and anyone who feels most alive outside — this trip brings you face-to-face with Thailand's raw beauty and the rush that comes from meeting it head-on.
              </p>
            </div>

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

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Included</p>
                <ul className="space-y-2 sans text-sm text-neutral-600">
                  {['6 nights 4★ accommodation', 'Daily breakfast', 'Lunch days 2, 3, 5', 'Farewell dinner', 'Full-day guided climbing', 'Half-day climbing session', 'Guided Old City tour', 'Jungle + waterfall hike', 'All climbing gear', 'Group airport transfers'].map(i => (
                    <li key={i} className="flex items-start gap-2"><span className="text-neutral-300 mt-0.5">—</span>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="sans text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Not Included</p>
                <ul className="space-y-2 sans text-sm text-neutral-500">
                  {['Flights', 'Travel insurance (required)', 'Personal climbing gear (shoes, chalk)', 'Meals not listed', 'Personal expenses', 'Visa if required'].map(i => (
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
                  { label: 'Dates', value: 'Dec 11–17, 2026' },
                  { label: 'Duration', value: '7 days · 6 nights' },
                  { label: 'Location', value: 'Chiang Mai, Thailand' },
                  { label: 'Level', value: 'Moderate' },
                  { label: 'Group Size', value: '12–16' },
                  { label: 'Price', value: '$3,057 / person' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-baseline border-b border-neutral-50 pb-3 last:border-0">
                    <p className="sans text-[10px] tracking-widest uppercase text-neutral-400">{label}</p>
                    <p className="sans text-sm text-right">{value}</p>
                  </div>
                ))}
              </div>
              <a href="https://www.tourhero.com/en/epic-adventures/thailand/thai-hard-climb-hike-and-discover-with-tasha-callum-450399634"
                target="_blank" rel="noopener noreferrer"
                className="sans block text-center text-xs tracking-widest uppercase bg-black text-white px-6 py-4 hover:bg-neutral-800 transition-colors w-full">
                Reserve on TourHero
              </a>
              <p className="sans text-[10px] text-neutral-400 text-center mt-3">Pay later with Affirm or Klarna</p>
            </div>

            <div className="border border-neutral-100 p-6 text-center">
              <p className="sans text-[10px] tracking-widest uppercase text-neutral-400 mb-2">Also Available</p>
              <Link href="/trips/krabi" className="sans text-sm tracking-wide hover:opacity-60 transition-opacity">
                Cliff Hangers — Krabi<br />
                <span className="text-neutral-400 text-xs">Dec 2–8</span>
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
