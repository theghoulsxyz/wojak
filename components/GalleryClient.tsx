'use client';

import { useEffect, useState } from 'react';
import { SavedPfp } from '@/lib/types';

const STORAGE_KEY = 'wojak-pfp-gallery';

function download(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}

export default function GalleryClient() {
  const [items, setItems] = useState<SavedPfp[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || '[]';
      setItems(JSON.parse(raw));
    } catch {
      setItems([]);
    }
  }, []);

  const remove = (id: string) => {
    const next = items.filter((item) => item.id !== id);
    setItems(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const clearAll = () => {
    setItems([]);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <div className="mb-5 text-6xl">🫠</div>
        <h2 className="mb-2 text-2xl font-black">No saved PFPs yet</h2>
        <p className="text-white/60">Create a few variants in the builder and save them here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-black">Local Gallery</h2>
          <p className="text-white/60">Saved in your browser only.</p>
        </div>
        <button onClick={clearAll} className="button-secondary">
          Clear All
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="card overflow-hidden p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.pngDataUrl || item.svg} alt={item.name} className="aspect-square w-full rounded-[1.5rem] object-cover" />
            <div className="p-3">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="text-sm text-white/50">{new Date(item.createdAt).toLocaleString()}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">{item.state.eyeStyle}</div>
              </div>
              <div className="grid gap-2 text-xs text-white/60 sm:grid-cols-2">
                <div className="rounded-xl bg-white/5 px-3 py-2">Hat: {item.state.hat}</div>
                <div className="rounded-xl bg-white/5 px-3 py-2">Glasses: {item.state.accessory}</div>
                <div className="rounded-xl bg-white/5 px-3 py-2">Beard: {item.state.beard}</div>
                <div className="rounded-xl bg-white/5 px-3 py-2">BG: {item.state.background}</div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => item.pngDataUrl && download(item.pngDataUrl, `${item.name.toLowerCase().replace(/\s+/g, '-')}.png`)} className="button-primary text-sm">
                  Download
                </button>
                <button onClick={() => remove(item.id)} className="button-secondary text-sm">
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
