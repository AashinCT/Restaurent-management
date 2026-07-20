/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary:   '#6D071A',
        secondary: '#D4AF37',
        accent:    '#FF7A00',
        success:   '#00C853',
        warning:   '#FFB300',
        danger:    '#FF3D57',
        light: { bg: '#FFF8F0', text: '#111111' },
        dark:  { bg: '#111111', text: '#FFF8F0' },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins:  ['Poppins', 'sans-serif'],
        inter:    ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #6D071A 0%, #FF7A00 100%)',
        'gradient-gold':   'linear-gradient(135deg, #D4AF37 0%, #FFE680 100%)',
      },
      boxShadow: {
        glass:   '0 8px 32px rgba(31,38,135,0.2)',
        luxury:  '0 20px 60px rgba(0,0,0,0.25)',
        soft:    '0 4px 24px rgba(0,0,0,0.08)',
      },
      backdropBlur: { xs: '2px' },
      animation: {
        'fade-up':   'fadeUp 0.55s ease-out both',
        'fade-down': 'fadeDown 0.55s ease-out both',
        float:       'float 3s ease-in-out infinite',
        shimmer:     'shimmer 1.6s linear infinite',
      },
      keyframes: {
        fadeUp:   { from: { opacity: '0', transform: 'translateY(28px)' }, to: { opacity: '1', transform: 'none' } },
        fadeDown: { from: { opacity: '0', transform: 'translateY(-28px)' }, to: { opacity: '1', transform: 'none' } },
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        shimmer:  { '0%': { backgroundPosition: '-800px 0' }, '100%': { backgroundPosition: '800px 0' } },
      },
    },
  },
  plugins: [
    // scrollbar-hide utility
    function ({ addUtilities }) {
      addUtilities({
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        },
        '.scrollbar-thin': {
          'scrollbar-width': 'thin',
          '&::-webkit-scrollbar': { width: '4px', height: '4px' },
        },
      })
    },
  ],
}
