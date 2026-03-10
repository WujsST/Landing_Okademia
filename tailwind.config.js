/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: 'var(--primary)',
        accent: 'var(--accent)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        surface: 'var(--surface)',
        'surface-elevated': 'var(--surface-elevated)',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        drama: ['DM Serif Display', 'serif'],
        data: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
