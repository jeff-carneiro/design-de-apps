/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#990000',
          hover: '#b32d2d',
          light: 'rgba(153, 0, 0, 0.15)',
        },
        ufpe: {
          bordeaux: '#990000',
          'bordeaux-hover': '#b32d2d',
        },
      },
      fontFamily: {
        ufpe: ['"Trebuchet MS"', 'Trebuchet', 'sans-serif'],
      },
      spacing: {
        '4.5': '18px',
        '18': '72px',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 20px rgba(153, 0, 0, 0.3)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.12)',
      },
      transitionDuration: {
        'smooth': '200ms',
      },
      backdropBlur: {
        'panel': '12px',
      },
    },
  },
  plugins: [],
}
