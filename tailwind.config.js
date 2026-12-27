/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      colors: {
        duo: {
          green: '#58CC02',
          greenDark: '#46A302',
          blue: '#1CB0F6',
          blueDark: '#1899D6',
          red: '#FF4B4B',
          redDark: '#EA2B2B',
          gold: '#FFC800',
          goldDark: '#E5B400',
          purple: '#CE82FF',
          purpleDark: '#A568CC',
        },
        subject: {
          islamic: '#10B981',
          islamicDark: '#059669',
          arabic: '#F59E0B',
          arabicDark: '#D97706',
          french: '#3B82F6',
          frenchDark: '#2563EB',
          histgeo: '#F97316',
          histgeoDark: '#EA580C',
        },
      },
      boxShadow: {
        duo: '0 4px 0 rgba(0, 0, 0, 0.12)',
        card: '0 2px 12px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};
