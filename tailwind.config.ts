import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E1B2C',
        'ink-soft': '#16273D',
        paper: '#FAFAF8',
        teal: '#0F6E64',
        'teal-soft': '#E4F0EE',
        amber: '#E8A33D',
        slate: '#5B6472',
        line: '#D8DDE3',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
      },
      letterSpacing: {
        widest2: '0.18em',
      },
    },
  },
  plugins: [],
};

export default config;
