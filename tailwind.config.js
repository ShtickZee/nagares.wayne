/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          DEFAULT: '#3B185F',
          hover: '#290F44',
          soft: '#F2ECF9',
          border: '#D8CBEB',
        },
        alabaster: '#F8F7FA',
        hairline: '#E6E2EE',
        ink: {
          DEFAULT: '#16121F',
          muted: '#544D63',
          subtle: '#625A73',
        },
        ochre: {
          DEFAULT: '#945206',
          border: '#E5C697',
          soft: '#FDF5E6',
        },
        sage: {
          DEFAULT: '#1F6F5C',
          border: '#B8DDD4',
          soft: '#ECF7F4',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
