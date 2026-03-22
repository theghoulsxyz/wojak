'use client';

import { buildWojakSvg, svgToDataUrl } from '@/lib/wojak';
import { BuilderState } from '@/lib/types';

export default function WojakPreview({ state, className = '' }: { state: BuilderState; className?: string }) {
  const svg = buildWojakSvg(state);
  const dataUrl = svgToDataUrl(svg);

  return (
    <div className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dataUrl} alt={state.name || 'Wojak preview'} className="h-full w-full rounded-[2rem] object-cover" />
    </div>
  );
}
