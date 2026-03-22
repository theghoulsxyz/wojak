import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/generate', label: 'Generate' },
  { href: '/gallery', label: 'Gallery' }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0f17]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-xl shadow-lg shadow-fuchsia-500/20">
            ☠️
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-300">Wojak Lab</p>
            <p className="text-lg font-black text-white">PFP Generator</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-2xl px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/8 hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/generate" className="button-primary text-sm">
          Open Builder
        </Link>
      </div>
    </header>
  );
}
