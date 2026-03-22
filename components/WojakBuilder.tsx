'use client';

import { useEffect, useMemo, useState } from 'react';
import { BuilderState, SavedPfp } from '@/lib/types';
import { buildWojakSvg, defaultState, svgToDataUrl } from '@/lib/wojak';
import WojakPreview from './WojakPreview';

const STORAGE_KEY = 'wojak-pfp-gallery';

const presets: Array<{ label: string; patch: Partial<BuilderState> }> = [
  { label: 'Classic Doomer', patch: { name: 'Classic Doomer', background: 'midnight', eyeStyle: 'tired', mouthStyle: 'flat', accessory: 'none', hat: 'none', beard: 'stubble', tears: false } },
  { label: 'Dealer Shades', patch: { name: 'Dealer Shades', background: 'lava', eyeStyle: 'classic', accessory: 'dealwithit', mouthStyle: 'smile', beard: 'none' } },
  { label: 'King Wojak', patch: { name: 'King Wojak', background: 'sunset', hat: 'crown', accessory: 'round', mouthStyle: 'smile', blush: true } },
  { label: 'Sad Chad', patch: { name: 'Sad Chad', background: 'ocean', beard: 'full', mouthStyle: 'sad', eyeStyle: 'wide', tears: true } },
  { label: 'Beanie Night', patch: { name: 'Beanie Night', background: 'mono', hat: 'beanie', eyeStyle: 'happy', mouthStyle: 'smile' } }
];

const skinOptions = ['#f3d8c2', '#efc3a3', '#d8a37c', '#8d654b', '#5b3a29'];
const shirtOptions = ['#161b2d', '#1e293b', '#0f766e', '#7c2d12', '#7e22ce', '#111827', '#b91c1c'];

async function svgToPngDataUrl(svg: string) {
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  try {
    const image = new Image();
    image.decoding = 'async';
    image.src = url;
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('Unable to load SVG preview for export.'));
    });

    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Canvas export is not available in this browser.');
    }

    ctx.drawImage(image, 0, 0, 1024, 1024);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}

export default function WojakBuilder() {
  const [state, setState] = useState<BuilderState>(defaultState);
  const [status, setStatus] = useState<string>('Ready to build.');
  const [isExporting, setIsExporting] = useState(false);
  const svg = useMemo(() => buildWojakSvg(state), [state]);

  useEffect(() => {
    const saved = window.localStorage.getItem('wojak-builder-last');
    if (saved) {
      try {
        setState(JSON.parse(saved) as BuilderState);
      } catch {
        window.localStorage.removeItem('wojak-builder-last');
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('wojak-builder-last', JSON.stringify(state));
  }, [state]);

  const patch = (next: Partial<BuilderState>) => setState((current) => ({ ...current, ...next }));

  const handleExport = async () => {
    setIsExporting(true);
    setStatus('Exporting PNG...');
    try {
      const png = await svgToPngDataUrl(svg);
      downloadDataUrl(png, `${(state.name || 'wojak-pfp').toLowerCase().replace(/\s+/g, '-')}.png`);
      setStatus('PNG exported successfully.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Export failed.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSave = async () => {
    setStatus('Saving to gallery...');
    try {
      const png = await svgToPngDataUrl(svg);
      const item: SavedPfp = {
        id: crypto.randomUUID(),
        name: state.name || 'Untitled Wojak',
        createdAt: new Date().toISOString(),
        svg,
        pngDataUrl: png,
        state
      };

      const current = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]') as SavedPfp[];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([item, ...current].slice(0, 24)));
      setStatus('Saved to gallery.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Save failed.');
    }
  };

  return (
    <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="card p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black text-white">Live Builder</h2>
            <p className="text-sm text-white/60">Mix traits, export PNG and save variants locally.</p>
          </div>
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">{status}</div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-white/80">Preset</label>
              <div className="flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <button key={preset.label} onClick={() => patch(preset.patch)} className="input-chip text-left hover:bg-white/10">
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/80">Name</label>
              <input value={state.name} onChange={(e) => patch({ name: e.target.value })} className="input-chip w-full" placeholder="Enter PFP name" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">Background</label>
                <select value={state.background} onChange={(e) => patch({ background: e.target.value as BuilderState['background'] })} className="input-chip w-full">
                  <option value="midnight">Midnight</option>
                  <option value="sunset">Sunset</option>
                  <option value="mint">Mint</option>
                  <option value="lava">Lava</option>
                  <option value="ocean">Ocean</option>
                  <option value="mono">Mono</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">Eyes</label>
                <select value={state.eyeStyle} onChange={(e) => patch({ eyeStyle: e.target.value as BuilderState['eyeStyle'] })} className="input-chip w-full">
                  <option value="classic">Classic</option>
                  <option value="tired">Tired</option>
                  <option value="angry">Angry</option>
                  <option value="happy">Happy</option>
                  <option value="wide">Wide</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">Mouth</label>
                <select value={state.mouthStyle} onChange={(e) => patch({ mouthStyle: e.target.value as BuilderState['mouthStyle'] })} className="input-chip w-full">
                  <option value="flat">Flat</option>
                  <option value="smile">Smile</option>
                  <option value="sad">Sad</option>
                  <option value="open">Open</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">Glasses</label>
                <select value={state.accessory} onChange={(e) => patch({ accessory: e.target.value as BuilderState['accessory'] })} className="input-chip w-full">
                  <option value="none">None</option>
                  <option value="dealwithit">Deal With It</option>
                  <option value="round">Round Glasses</option>
                  <option value="thug">Thug Shades</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">Hat</label>
                <select value={state.hat} onChange={(e) => patch({ hat: e.target.value as BuilderState['hat'] })} className="input-chip w-full">
                  <option value="none">None</option>
                  <option value="beanie">Beanie</option>
                  <option value="cap">Cap</option>
                  <option value="crown">Crown</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/80">Beard</label>
                <select value={state.beard} onChange={(e) => patch({ beard: e.target.value as BuilderState['beard'] })} className="input-chip w-full">
                  <option value="none">None</option>
                  <option value="stubble">Stubble</option>
                  <option value="full">Full Beard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/80">Skin tone</label>
              <div className="flex flex-wrap gap-2">
                {skinOptions.map((color) => (
                  <button key={color} onClick={() => patch({ skin: color })} className="h-11 w-11 rounded-2xl border border-white/15" style={{ backgroundColor: color }} aria-label={`Skin ${color}`} />
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/80">Shirt color</label>
              <div className="flex flex-wrap gap-2">
                {shirtOptions.map((color) => (
                  <button key={color} onClick={() => patch({ shirt: color })} className="h-11 w-11 rounded-2xl border border-white/15" style={{ backgroundColor: color }} aria-label={`Shirt ${color}`} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-white/80">
                  <span>Eyebrow tilt</span>
                  <span>{state.eyebrowTilt}</span>
                </div>
                <input type="range" min={-16} max={16} value={state.eyebrowTilt} onChange={(e) => patch({ eyebrowTilt: Number(e.target.value) })} className="range" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-white/80">
                  <span>Eye size</span>
                  <span>{state.eyeSize.toFixed(2)}</span>
                </div>
                <input type="range" min={0.8} max={1.5} step={0.05} value={state.eyeSize} onChange={(e) => patch({ eyeSize: Number(e.target.value) })} className="range" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-white/80">
                  <span>Mouth curve</span>
                  <span>{state.mouthCurve}</span>
                </div>
                <input type="range" min={-18} max={18} value={state.mouthCurve} onChange={(e) => patch({ mouthCurve: Number(e.target.value) })} className="range" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-white/80">
                  <span>Head roundness</span>
                  <span>{state.headRoundness}</span>
                </div>
                <input type="range" min={18} max={54} value={state.headRoundness} onChange={(e) => patch({ headRoundness: Number(e.target.value) })} className="range" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="input-chip flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={state.blush} onChange={(e) => patch({ blush: e.target.checked })} />
                Blush
              </label>
              <label className="input-chip flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={state.tears} onChange={(e) => patch({ tears: e.target.checked })} />
                Tears
              </label>
              <label className="input-chip flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={state.outline} onChange={(e) => patch({ outline: e.target.checked })} />
                Outline
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <WojakPreview state={state} className="card mx-auto aspect-square max-w-[520px] overflow-hidden p-3" />

            <div className="grid gap-3 sm:grid-cols-2">
              <button onClick={handleExport} disabled={isExporting} className="button-primary disabled:cursor-not-allowed disabled:opacity-60">
                {isExporting ? 'Exporting...' : 'Download PNG'}
              </button>
              <button onClick={handleSave} disabled={isExporting} className="button-secondary disabled:cursor-not-allowed disabled:opacity-60">
                Save to Gallery
              </button>
              <button onClick={() => patch(defaultState)} className="button-secondary">
                Reset
              </button>
              <button onClick={() => downloadDataUrl(svgToDataUrl(svg), `${(state.name || 'wojak-pfp').toLowerCase().replace(/\s+/g, '-')}.svg`)} className="button-secondary">
                Download SVG
              </button>
            </div>

            <div className="card p-4">
              <p className="mb-2 text-sm font-semibold text-white/80">Why this build is useful</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• No backend required — everything works client-side.</li>
                <li>• PNG + SVG export built in.</li>
                <li>• Saved gallery stored locally in browser.</li>
                <li>• Easy to extend with more hats, expressions and meme presets.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card p-6">
          <h3 className="mb-3 text-xl font-black">How to extend it</h3>
          <div className="space-y-3 text-sm text-white/65">
            <p>Add more accessories by expanding the SVG helpers in <code className="rounded bg-black/30 px-2 py-1 text-white">lib/wojak.ts</code>.</p>
            <p>Connect the save action to Supabase or Firebase later if you want public community galleries.</p>
            <p>You can also add image upload, AI style transfer, wallet connect or mint flow later on top of this starter.</p>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="mb-3 text-xl font-black">Style direction</h3>
          <div className="grid gap-3 text-sm text-white/70">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Dark glossy landing style inspired by meme/PFP launch sites.</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Builder-first UX with big preview and fast controls.</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Local gallery page so users can review saved versions instantly.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
