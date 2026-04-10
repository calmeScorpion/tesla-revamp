import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0A0A0A',
          secondary: '#111111',
          card: '#1A1A1A',
          elevated: '#222222',
        },
        tesla: {
          red: '#E31937',
          white: '#F2F2F2',
        },
        accent: '#3CCF4E',
        border: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['var(--font-geist-sans)', 'sans-serif'],
        body: ['var(--font-geist-sans)', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 24px rgba(227,25,55,0.3)' },
          '50%': { boxShadow: '0 0 48px rgba(227,25,55,0.5)' },
        },
      },
      boxShadow: {
        card: '0 8px 32px rgba(0,0,0,0.4)',
        glow: '0 0 20px rgba(227,25,55,0.25), 0 0 60px rgba(227,25,55,0.1)',
        'glow-lg': '0 0 30px rgba(227,25,55,0.3), 0 0 80px rgba(227,25,55,0.12)',
        'glow-subtle': '0 0 15px rgba(227,25,55,0.15), 0 0 40px rgba(227,25,55,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(227,25,55,0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
