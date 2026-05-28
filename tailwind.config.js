/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-unbounded)', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['monospace'],
      },
      colors: {
        canvas: '#1C1C1C',
        card: '#000000',
        showreel: '#E2DDD7',
        ink: '#F0EEE9',
        muted: 'rgba(255,255,255,0.45)',
        faint: 'rgba(255,255,255,0.18)',
        border: 'rgba(255,255,255,0.07)',
        'border-strong': 'rgba(255,255,255,0.14)',
        divider: '#111111',
      },
      borderRadius: {
        card: '22px',
        inner: '14px',
        pill: '999px',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-inout': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
    },
  },
  plugins: [],
}
