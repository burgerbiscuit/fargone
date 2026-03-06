import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About | Fargone — Tasha & Callum',
  description: 'Tasha and Callum are climbers and travelers leading small group adventure trips. Thailand December 2026.',
}

export default function About() {
  return (
    <main className="min-h-screen bg-white pt-20">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-white/90 backdrop-blur-sm border-b border-black/5">
        <Link href="/" className="sans text-xs tracking-[0.3em] uppercase font-medium">Fargone</Link>
        <div className="flex items-center gap-8">
          <Link href="/trips" className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">Trips</Link>
          <Link href="/about" className="sans text-xs tracking-widest uppercase text-black">About</Link>
          <a href="https://tiktok.com/@fargonetour" target="_blank" rel="noopener noreferrer"
            className="sans text-xs tracking-widest uppercase text-neutral-500 hover:text-black transition-colors">TikTok</a>
        </div>
      </nav>

      <section className="max-w-3xl mx-auto px-6 py-24">
        <p className="sans text-xs tracking-[0.3em] uppercase text-neutral-400 mb-6">About</p>
        <h1 className="sans text-3xl font-light tracking-widest uppercase mb-12">Tasha & Callum</h1>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <img src="https://assets.tourhero.com/jb9yz0z4o6neo8fvnbpjuv83wsnz"
            alt="Climbing in Thailand" className="w-full aspect-square object-cover" />
          <div className="flex flex-col justify-center space-y-5">
            <p className="text-base leading-relaxed text-neutral-700">
              We've been climbing and traveling together for several years, drawn to the way climbing builds connection — between people, places, and stories. What began as shared days at our local gym has grown into a deep love for exploring the world through climbing.
            </p>
            <p className="text-base leading-relaxed text-neutral-700">
              We're passionate about creating welcoming, thoughtful spaces for climbers who value community as much as movement. Whether on the wall or around a shared meal, we believe the best trips are shaped by the people you climb with.
            </p>
            <p className="text-base leading-relaxed text-neutral-700">
              Beyond travel, we also collaborate on <a href="https://instagram.com/climberstories" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Tender Moments for Calloused Hands</a> (@climberstories) — a storytelling project that highlights the quieter, human moments of the climbing world.
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-12 flex flex-col sm:flex-row gap-4">
          <a href="https://tiktok.com/@fargonetour" target="_blank" rel="noopener noreferrer"
            className="sans text-xs tracking-widest uppercase border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors text-center">
            @fargonetour on TikTok
          </a>
          <a href="https://instagram.com/climberstories" target="_blank" rel="noopener noreferrer"
            className="sans text-xs tracking-widest uppercase border border-neutral-300 px-6 py-3 hover:border-black transition-colors text-center">
            @climberstories
          </a>
          <Link href="/trips"
            className="sans text-xs tracking-widest uppercase border border-neutral-300 px-6 py-3 hover:border-black transition-colors text-center">
            View Trips
          </Link>
        </div>
      </section>

      <footer className="border-t border-neutral-100 py-8 px-6 flex items-center justify-between">
        <p className="sans text-xs text-neutral-400 tracking-widest uppercase">Fargone</p>
        <p className="sans text-xs text-neutral-400">© 2026</p>
      </footer>
    </main>
  )
}
