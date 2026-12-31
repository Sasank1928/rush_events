/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          champagne: '#D4AF37',
          metallic: '#C49A36',
          light: '#F0D78C',
          soft: '#E6CA6E',
          dark: '#9E781E',
        },
        burgundy: {
          DEFAULT: '#650B20',
          deep: '#3B0715',
          rich: '#4F0919',
          soft: '#821D34',
        },
        cream: {
          DEFAULT: '#FFF3DF',
          light: '#FFF9F0',
        },
        ivory: '#F9EBD5',
        peach: '#F5D5C1',
        rosegold: '#B76E79',
        beige: '#E8D2B5',
        ink: '#17100D',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(59, 7, 21, 0.22)',
        gold: '0 10px 30px -10px rgba(212, 175, 55, 0.35)',
        'gold-glow': '0 0 28px rgba(212, 175, 55, 0.32)',
        card: '0 12px 35px -12px rgba(23, 16, 13, 0.14)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #9E781E 0%, #D4AF37 30%, #F0D78C 52%, #C49A36 78%, #8F6B1A 100%)',
        'burgundy-gradient':
          'linear-gradient(135deg, #3B0715 0%, #650B20 55%, #4F0919 100%)',
        'cream-gradient':
          'linear-gradient(180deg, #FFF9F0 0%, #FFF3DF 50%, #F9EBD5 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer': 'shimmer 3.2s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 0.95 },
        },
      },
    },
  },
  plugins: [],
};
