/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F4EFEA',
          300: '#EBE3DA',
          400: '#DFD5C8',
          500: '#C8BCAC',
        },
        charcoal: {
          950: '#0B0F19',
          900: '#121826',
          850: '#161F30',
          800: '#1E2738',
          700: '#2D3748',
          600: '#4A5568',
          500: '#718096',
        },
        coral: {
          400: '#FF7A59',
          500: '#FF5733',
          600: '#E04826',
          700: '#C2381A',
        },
        sun: {
          400: '#FCD34D',
          500: '#F59E0B',
          600: '#D97706',
        },
        olive: {
          500: '#4E6E5D',
          600: '#3D5849',
        },
        sand: '#EFE9DF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'editorial': '4px 4px 0px 0px #121826',
        'editorial-sm': '2px 2px 0px 0px #121826',
        'editorial-lg': '6px 6px 0px 0px #121826',
        'editorial-coral': '4px 4px 0px 0px #FF5733',
        'editorial-white': '4px 4px 0px 0px #FFFFFF',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}
