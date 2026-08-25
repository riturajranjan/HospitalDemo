import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      colors: {
        pearl: '#123F35',
        ivory: '#F2F1EB',
        botanical: '#123F35',
        sage: '#73988A',
        eucalyptus: '#AFCFC1',
        champagne: '#C7C3A8',
        peach: '#C98476',
        lavender: '#AFCFC1',
        charcoal: '#173B33',
        muted: '#A6B4AE',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 4px)',
        sm: 'calc(var(--radius) - 8px)',
        xl: 'calc(var(--radius) + 8px)',
        '2xl': 'calc(var(--radius) + 16px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'bloom-1': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(30px,-20px) scale(1.08)' },
        },
        'bloom-2': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(-25px,25px) scale(1.12)' },
        },
        'bloom-3': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(20px,30px) scale(0.95)' },
        },
        'pulse-dot': {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
        'breathe': {
          '0%,100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.025)' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'bloom-1': 'bloom-1 14s ease-in-out infinite',
        'bloom-2': 'bloom-2 18s ease-in-out infinite',
        'bloom-3': 'bloom-3 16s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'breathe': 'breathe 6s ease-in-out infinite',
        'shimmer': 'shimmer 1.2s ease-in-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
