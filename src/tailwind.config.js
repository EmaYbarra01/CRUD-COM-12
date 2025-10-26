export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0f1724',
        'panel': 'rgba(255,255,255,0.04)',
        'neon-1': '#7C5CFF',
        'neon-2': '#00E5A8',
        'cta': '#FFB86B',
        'muted': '#9CA3AF'
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'neon-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(124,92,255,0.25)' },
          '70%': { boxShadow: '0 0 20px 8px rgba(124,92,255,0.06)' },
          '100%': { boxShadow: '0 0 0 0 rgba(124,92,255,0)' }
        },
        'gradient-pan': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' }
        }
      },
      animation: {
        'neon-pulse': 'neon-pulse 2s infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite'
      }
    },
  },
  plugins: [],
}
