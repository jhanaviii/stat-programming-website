/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lab: '#0a0d14',
        'lab-mid': '#0f1420',
        'lab-card': '#131824',
        paper: '#f8f7f4',
        'paper-mid': '#f0ede8',
        signal: '#22d3c8',
        'signal-dim': '#0f6e6a',
        'stage-capture': '#22d3c8',
        'stage-standardize': '#6366f1',
        'stage-program': '#8b5cf6',
        'stage-validate': '#f59e0b',
        'stage-submit': '#10b981',
        pass: '#10b981',
        fail: '#ef4444',
        caution: '#f59e0b',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      maxWidth: {
        reading: '72ch',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        88: '22rem',
        112: '28rem',
        128: '32rem',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(34,211,200,0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(34,211,200,0.6)' },
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
