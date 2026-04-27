/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#05060A',
        'bg-soft': '#0B0E17',
        blue: '#2BBFFF',
        purple: '#8A4DFF',
        magenta: '#D946EF',
        muted: '#AEB4C2',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'erudition-gradient':
          'linear-gradient(135deg, #2BBFFF 0%, #8A4DFF 55%, #D946EF 100%)',
      },
      boxShadow: {
        'glow-blue': '0 0 40px -8px rgba(43,191,255,0.5)',
        'glow-purple': '0 0 60px -12px rgba(138,77,255,0.45)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
