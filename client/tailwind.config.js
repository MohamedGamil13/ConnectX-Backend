/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0B0D10',
        surface: '#14181F',
        'surface-low': '#111317',
        'surface-high': '#1A1F27',
        border: '#232933',
        primary: '#E6E6E6',
        'primary-hover': '#FFFFFF',
        'on-primary': '#0B0D10',
        'text-primary': '#F3F4F6',
        'text-muted': '#9CA3AF',
        emerald: {
          DEFAULT: '#10B981',
        },
        amber: {
          DEFAULT: '#F59E0B',
        },
        locked: '#4B5563',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        none: '0px',
      },
    },
  },
  plugins: [],
};
