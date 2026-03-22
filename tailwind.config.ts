import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,.06), 0 24px 80px rgba(0,0,0,.35)'
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at center, rgba(255,255,255,0.08) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
};

export default config;
