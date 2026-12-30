/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        surface: '#FFFFFF',
        'surface-elevated': '#F4F2EE',
        hairline: '#E7E5E4',
        'hairline-hover': '#D6D3D1',
        ink: '#18181B',
        'ink-secondary': '#57534E',
        'ink-muted': '#78716C',
        accent: '#EA580C',
        'accent-soft': '#C2410C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"DM Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
