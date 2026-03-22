import { BuilderState } from './types';

export const defaultState: BuilderState = {
  name: 'Doomer #001',
  background: 'midnight',
  skin: '#f3d8c2',
  shirt: '#161b2d',
  eyeStyle: 'classic',
  mouthStyle: 'flat',
  accessory: 'none',
  hat: 'none',
  beard: 'none',
  blush: false,
  tears: false,
  outline: true,
  eyebrowTilt: 0,
  eyeSize: 1,
  mouthCurve: 0,
  headRoundness: 36
};

export const backgrounds = {
  midnight: ['#0f172a', '#312e81'],
  sunset: ['#fb7185', '#7c3aed'],
  mint: ['#10b981', '#0f172a'],
  lava: ['#ef4444', '#f97316'],
  ocean: ['#0ea5e9', '#1d4ed8'],
  mono: ['#2a2a2a', '#111111']
} as const;

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const mouthPath = (style: BuilderState['mouthStyle'], curve: number) => {
  const c = Math.max(-18, Math.min(18, curve));
  switch (style) {
    case 'smile':
      return `M 184 270 Q 220 ${292 + c} 256 270`;
    case 'sad':
      return `M 184 278 Q 220 ${248 + c} 256 278`;
    case 'open':
      return 'M 195 264 Q 220 286 245 264 Q 244 300 220 304 Q 196 299 195 264 Z';
    default:
      return `M 188 274 Q 220 ${274 + c} 252 274`;
  }
};

const eyes = (style: BuilderState['eyeStyle'], size: number) => {
  const s = Math.max(0.75, Math.min(1.5, size));
  switch (style) {
    case 'tired':
      return {
        left: `<ellipse cx="170" cy="203" rx="${18 * s}" ry="${8 * s}" fill="#fff"/><circle cx="170" cy="204" r="${5 * s}" fill="#151515"/><path d="M145 214 Q170 220 195 214" stroke="#7a6a60" stroke-width="3" fill="none"/>`,
        right: `<ellipse cx="270" cy="203" rx="${18 * s}" ry="${8 * s}" fill="#fff"/><circle cx="270" cy="204" r="${5 * s}" fill="#151515"/><path d="M245 214 Q270 220 295 214" stroke="#7a6a60" stroke-width="3" fill="none"/>`
      };
    case 'angry':
      return {
        left: `<ellipse cx="170" cy="205" rx="${15 * s}" ry="${10 * s}" fill="#fff"/><circle cx="170" cy="205" r="${5 * s}" fill="#151515"/><path d="M145 192 L196 201" stroke="#45352e" stroke-width="6" stroke-linecap="round"/>`,
        right: `<ellipse cx="270" cy="205" rx="${15 * s}" ry="${10 * s}" fill="#fff"/><circle cx="270" cy="205" r="${5 * s}" fill="#151515"/><path d="M244 201 L295 192" stroke="#45352e" stroke-width="6" stroke-linecap="round"/>`
      };
    case 'happy':
      return {
        left: `<path d="M146 208 Q170 ${183 - 6 * s} 194 208" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
        right: `<path d="M246 208 Q270 ${183 - 6 * s} 294 208" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`
      };
    case 'wide':
      return {
        left: `<ellipse cx="170" cy="202" rx="${16 * s}" ry="${15 * s}" fill="#fff"/><circle cx="170" cy="203" r="${6 * s}" fill="#151515"/>`,
        right: `<ellipse cx="270" cy="202" rx="${16 * s}" ry="${15 * s}" fill="#fff"/><circle cx="270" cy="203" r="${6 * s}" fill="#151515"/>`
      };
    default:
      return {
        left: `<ellipse cx="170" cy="203" rx="${15 * s}" ry="${12 * s}" fill="#fff"/><circle cx="170" cy="204" r="${5 * s}" fill="#151515"/>`,
        right: `<ellipse cx="270" cy="203" rx="${15 * s}" ry="${12 * s}" fill="#fff"/><circle cx="270" cy="204" r="${5 * s}" fill="#151515"/>`
      };
  }
};

const glassesSvg = (style: BuilderState['accessory']) => {
  switch (style) {
    case 'dealwithit':
      return `<g>
        <rect x="139" y="186" width="64" height="26" rx="4" fill="#111"/>
        <rect x="237" y="186" width="64" height="26" rx="4" fill="#111"/>
        <rect x="203" y="194" width="34" height="6" fill="#111"/>
        <path d="M144 194 h54 M150 201 h40 M156 208 h24" stroke="#7dd3fc" stroke-width="3"/>
        <path d="M242 194 h54 M248 201 h40 M254 208 h24" stroke="#7dd3fc" stroke-width="3"/>
      </g>`;
    case 'round':
      return `<g>
        <circle cx="170" cy="203" r="24" fill="none" stroke="#d1d5db" stroke-width="4"/>
        <circle cx="270" cy="203" r="24" fill="none" stroke="#d1d5db" stroke-width="4"/>
        <path d="M194 203 H246" stroke="#d1d5db" stroke-width="4"/>
      </g>`;
    case 'thug':
      return `<g>
        <path d="M136 190 h66 l-10 24 h-56 z" fill="#111"/>
        <path d="M238 190 h66 l-10 24 h-56 z" fill="#111"/>
        <path d="M202 199 h36" stroke="#111" stroke-width="7" stroke-linecap="round"/>
        <path d="M141 196 h48 M145 203 h40 M149 210 h30" stroke="#facc15" stroke-width="3"/>
        <path d="M243 196 h48 M247 203 h40 M251 210 h30" stroke="#facc15" stroke-width="3"/>
      </g>`;
    default:
      return '';
  }
};

const hatSvg = (style: BuilderState['hat']) => {
  switch (style) {
    case 'beanie':
      return `<g><path d="M132 118 Q220 42 308 118 L308 145 Q220 125 132 145 Z" fill="#ef4444"/><rect x="132" y="138" width="176" height="28" rx="12" fill="#b91c1c"/></g>`;
    case 'cap':
      return `<g><path d="M144 132 Q220 82 296 132 L296 154 Q220 136 144 154 Z" fill="#2563eb"/><path d="M266 152 Q340 154 344 184 Q300 184 254 166 Z" fill="#1d4ed8"/></g>`;
    case 'crown':
      return `<g><path d="M136 146 L154 110 L192 138 L220 88 L248 138 L286 110 L304 146 L304 166 L136 166 Z" fill="#facc15" stroke="#ca8a04" stroke-width="4"/><circle cx="154" cy="110" r="8" fill="#60a5fa"/><circle cx="220" cy="88" r="8" fill="#f472b6"/><circle cx="286" cy="110" r="8" fill="#34d399"/></g>`;
    default:
      return '';
  }
};

const beardSvg = (style: BuilderState['beard']) => {
  switch (style) {
    case 'stubble':
      return `<path d="M168 286 Q220 310 272 286" stroke="#8b5e3c" stroke-width="8" fill="none" stroke-linecap="round" opacity=".65"/>`;
    case 'full':
      return `<path d="M148 260 Q160 328 220 338 Q280 328 292 260 Q286 306 220 320 Q154 306 148 260 Z" fill="#6b4423" opacity=".92"/><path d="M177 256 Q220 278 263 256" stroke="#5b371b" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    default:
      return '';
  }
};

export function buildWojakSvg(state: BuilderState) {
  const [bg1, bg2] = backgrounds[state.background];
  const stroke = state.outline ? '#101010' : 'transparent';
  const eyeSet = eyes(state.eyeStyle, state.eyeSize);
  const mouth = mouthPath(state.mouthStyle, state.mouthCurve);
  const eyebrowLeft = 188 + state.eyebrowTilt;
  const eyebrowRight = 188 - state.eyebrowTilt;
  const title = esc(state.name || 'Wojak PFP');
  const round = Math.max(18, Math.min(54, state.headRoundness));

  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 440 440" role="img" aria-labelledby="title desc">
    <title id="title">${title}</title>
    <desc id="desc">Layer generated Wojak avatar portrait.</desc>
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <radialGradient id="shine" cx="32%" cy="18%" r="75%">
        <stop offset="0%" stop-color="rgba(255,255,255,.40)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </radialGradient>
    </defs>

    <rect width="440" height="440" rx="44" fill="url(#bg)"/>
    <circle cx="90" cy="70" r="92" fill="url(#shine)" opacity=".7"/>
    <circle cx="360" cy="378" r="118" fill="rgba(255,255,255,.05)"/>

    <path d="M120 370 Q220 330 320 370 L320 440 L120 440 Z" fill="${state.shirt}"/>
    <path d="M154 362 Q220 326 286 362" stroke="#ffffff14" stroke-width="4" fill="none"/>

    <path d="M110 150 Q110 74 220 66 Q330 74 330 150 L330 238 Q330 342 220 350 Q110 342 110 238 Z"
      fill="${state.skin}" stroke="${stroke}" stroke-width="4" rx="${round}"/>
    <path d="M136 162 Q142 118 176 99" stroke="#ffffff30" stroke-width="6" fill="none" stroke-linecap="round"/>

    ${hatSvg(state.hat)}

    <path d="M140 ${eyebrowLeft} Q170 ${174 + state.eyebrowTilt} 198 ${eyebrowLeft}" stroke="#5a4034" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M242 ${eyebrowRight} Q270 ${174 - state.eyebrowTilt} 300 ${eyebrowRight}" stroke="#5a4034" stroke-width="6" fill="none" stroke-linecap="round"/>

    ${eyeSet.left}
    ${eyeSet.right}

    <path d="M220 214 Q230 236 226 255" stroke="#c99777" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="${mouth}" stroke="#5a4034" stroke-width="6" fill="${state.mouthStyle === 'open' ? '#7f1d1d' : 'none'}" stroke-linecap="round" stroke-linejoin="round"/>

    ${state.blush ? '<ellipse cx="145" cy="245" rx="24" ry="11" fill="#fb7185" opacity=".35"/><ellipse cx="295" cy="245" rx="24" ry="11" fill="#fb7185" opacity=".35"/>' : ''}
    ${state.tears ? '<path d="M155 224 Q152 252 166 276" stroke="#60a5fa" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M275 224 Q272 252 286 276" stroke="#60a5fa" stroke-width="6" fill="none" stroke-linecap="round"/>' : ''}

    ${beardSvg(state.beard)}
    ${glassesSvg(state.accessory)}
  </svg>`;
}

export function svgToDataUrl(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
