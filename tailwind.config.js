/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#dbe4ff',
          200: '#bfcfff',
          300: '#93aeff',
          400: '#6384fc',
          500: '#4f5ff7',
          600: '#3b3aec',
          700: '#322ed0',
          800: '#2a28a8',
          900: '#282985',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
        game: {
          xp: '#FFD700',
          streak: '#FF6B35',
          health: '#22C55E',
          shield: '#3B82F6',
          legendary: '#A855F7',
        },
        surface: {
          dark: '#0F0F1A',
          card: '#1A1A2E',
          elevated: '#252542',
          border: '#2D2D4A',
        },
      },
      fontFamily: {
        sans: ['SpaceMono'],
      },
    },
  },
  plugins: [],
};
