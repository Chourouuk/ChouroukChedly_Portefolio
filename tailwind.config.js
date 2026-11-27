/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080B12',
        navy: '#0D1424',
        cyan: { DEFAULT: '#00E5FF', soft: '#7CF3FF' },
        azure: '#477BFF',
        violet: '#8067FF',
        snow: '#F5F7FA',
        mute: '#8A94A8',
        line: 'rgba(245,247,250,0.08)',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
}
