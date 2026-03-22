import Link from 'next/link';
import WojakPreview from '@/components/WojakPreview';
import { defaultState } from '@/lib/wojak';

const cards = [
  {
    title: 'Layer builder',
    text: 'Switch eyes, hats, beards, glasses, colors and expression live.'
  },
  {
    title: 'PNG + SVG export',
    text: 'Users can instantly export profile pictures in browser with no backend.'
  },
  {
    title: 'Local gallery',
    text: 'Save variants locally so people can compare ideas before posting.'
  }
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grid bg-[size:20px_20px] opacity-[0.14]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:py-24 xl:grid-cols-[1.1fr_0.9fr] xl:items-center">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-4 py-2 text-sm text-fuchsia-200">
              ⚡ Layer-based Wojak avatar website starter
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
              Build a <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">Wojak PFP generator</span> with the same polished vibe.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/65 md:text-xl">
              This version recreates the meme-launch style flow you wanted, but makes the generator actually usable right now with client-side traits, exports and a local gallery.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/generate" className="button-primary">
                Open Generator
              </Link>
              <Link href="/gallery" className="button-secondary">
                View Gallery
              </Link>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {cards.map((card) => (
                <div key={card.title} className="card p-5">
                  <h3 className="mb-2 text-lg font-black">{card.title}</h3>
                  <p className="text-sm text-white/60">{card.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="card mx-auto max-w-[560px] p-4">
              <WojakPreview
                state={{
                  ...defaultState,
                  name: 'Hero Wojak',
                  background: 'sunset',
                  eyeStyle: 'happy',
                  mouthStyle: 'smile',
                  accessory: 'round',
                  hat: 'crown',
                  blush: true
                }}
                className="aspect-square overflow-hidden rounded-[2rem]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-7">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-fuchsia-300">01</p>
            <h2 className="mb-3 text-2xl font-black">Launch fast</h2>
            <p className="text-white/65">You get a modern home page, a dedicated builder route and a gallery route out of the box.</p>
          </div>
          <div className="card p-7">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-fuchsia-300">02</p>
            <h2 className="mb-3 text-2xl font-black">Customize easy</h2>
            <p className="text-white/65">Traits are generated with SVG helper functions, so adding more meme parts is simple and clean.</p>
          </div>
          <div className="card p-7">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-fuchsia-300">03</p>
            <h2 className="mb-3 text-2xl font-black">Scale later</h2>
            <p className="text-white/65">Later you can plug in Supabase, Firebase, auth, AI image tools, wallet features or minting.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
