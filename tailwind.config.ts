import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        asphalt: '#0B0F14',
        graphite: '#111827',
        steel: '#64748B',
        chrome: '#E5E7EB',
        ignition: '#F97316',
        signal: '#FBBF24'
      },
      boxShadow: {
        glow: '0 0 40px rgba(249, 115, 22, 0.25)'
      },
      backgroundImage: {
        'garage-grid': 'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)'
      }
    }
  },
  plugins: [forms]
};

export default config;
