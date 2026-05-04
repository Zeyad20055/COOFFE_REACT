/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#fdf8f3',
          100: '#f5ede0',
          200: '#e8d5bb',
          300: '#d4b48c',
          400: '#b8895a',
          500: '#6F4E37',
          600: '#5a3e2b',
          700: '#4a3122',
          800: '#3a251a',
          900: '#2a1a11',
        },
        beige: {
          50:  '#fefefe',
          100: '#F5F5DC',
          200: '#ededc0',
          300: '#dede99',
          400: '#cccc70',
        },
        forest: {
          500: '#2E4F4F',
          600: '#243f3f',
          700: '#1a2f2f',
        },
        amber: {
          cafe: '#FF8C42',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        arabic: ['"Cairo"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-soft': 'bounceSoft 0.6s ease-in-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        bounceSoft: { '0%, 100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.08)' } },
      },
    },
  },
  plugins: [],
}
