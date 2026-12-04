/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        safen: {
          forest: '#093D22',
          forestDeep: '#062C18',
          forestCard: '#0F4D2D',
          emerald: '#107C41',
          mint: '#D1EFE0',
          mintSoft: '#EAF7F0',
          mintBorder: '#A7E3C3',
          surface: '#F2F4F8',
          surfaceCard: '#F7F9FB',
          border: '#E2E7EE',
          sos: '#E02B2B',
          sosHover: '#C82222',
          ink: '#0F172A',
          muted: '#475569',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(9, 61, 34, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 14px 32px -8px rgba(9, 61, 34, 0.14), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
        phone: '0 32px 64px -12px rgba(3, 24, 13, 0.55)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.65' },
          '70%': { transform: 'scale(1.18)', opacity: '0' },
          '100%': { transform: 'scale(1.18)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.6s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
