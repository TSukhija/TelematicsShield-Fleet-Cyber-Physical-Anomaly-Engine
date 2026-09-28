/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Newsreader"', '"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        editorial: {
          bg: '#FAF8F5',
          'bg-warm': '#F5F2EC',
          surface: '#FFFFFF',
          'surface-warm': '#FDFBF7',
          'surface-muted': '#F2EFEB',
          border: '#E8E4DC',
          'border-subtle': '#F0EDE6',
          'border-focus': '#C2B8A3',
          ink: '#23211E',
          'ink-secondary': '#544E48',
          'ink-muted': '#887F75',
          'ink-faint': '#B8B0A5',
        },
        sage: {
          50: '#F4F7F4',
          100: '#E6EEE7',
          200: '#CDDDD0',
          500: '#52795D',
          600: '#43654C',
          700: '#35503C',
          800: '#283C2D',
        },
        terracotta: {
          50: '#FCF5F3',
          100: '#F9EAE5',
          200: '#F2CECE',
          500: '#C2593F',
          600: '#A6462D',
          700: '#843723',
          800: '#642A1A',
        },
        slateearth: {
          50: '#F4F6F7',
          100: '#E5EAEB',
          200: '#CAD4D7',
          500: '#5F737E',
          600: '#4D5E67',
          700: '#3D4A52',
        },
        ochre: {
          50: '#FAF6EE',
          100: '#F4E9D6',
          200: '#E9D2AC',
          500: '#C88332',
          600: '#AB6C24',
          700: '#875319',
        },
      },
      boxShadow: {
        'soft-xs': '0 2px 6px -1px rgba(35, 33, 30, 0.03), 0 1px 3px -1px rgba(35, 33, 30, 0.02)',
        'soft-sm': '0 4px 14px -2px rgba(35, 33, 30, 0.04), 0 2px 6px -1px rgba(35, 33, 30, 0.02)',
        'soft-md': '0 10px 25px -4px rgba(35, 33, 30, 0.05), 0 4px 10px -2px rgba(35, 33, 30, 0.03)',
        'soft-lg': '0 18px 40px -6px rgba(35, 33, 30, 0.06), 0 8px 16px -3px rgba(35, 33, 30, 0.03)',
        'soft-xl': '0 28px 60px -8px rgba(35, 33, 30, 0.08), 0 12px 24px -4px rgba(35, 33, 30, 0.04)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(35, 33, 30, 0.03)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
