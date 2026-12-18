/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'] },
      colors: {
        canvas: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        lav: 'var(--lav)',
        'lav-soft': 'var(--lav-soft)',
        mint: 'var(--mint)',
        'mint-soft': 'var(--mint-soft)',
        sky: 'var(--sky)',
        'sky-soft': 'var(--sky-soft)',
        rose: 'var(--rose)',
        'rose-soft': 'var(--rose-soft)',
        amber: 'var(--amber)',
        'amber-soft': 'var(--amber-soft)',
        'on-lav': 'var(--on-lav)',
      },
      boxShadow: { card: '0 1px 2px rgba(60,50,90,.04), 0 8px 24px -12px rgba(60,50,90,.14)' },
    },
  },
  plugins: [],
};
