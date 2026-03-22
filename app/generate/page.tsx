import WojakBuilder from '@/components/WojakBuilder';

export default function GeneratePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="mb-8 max-w-3xl">
        <div className="mb-4 inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-4 py-2 text-sm text-fuchsia-200">Generator</div>
        <h1 className="text-4xl font-black md:text-5xl">Wojak PFP Builder</h1>
        <p className="mt-3 text-lg text-white/60">Create instant profile pictures using selectable layers and client-side export.</p>
      </div>
      <WojakBuilder />
    </div>
  );
}
