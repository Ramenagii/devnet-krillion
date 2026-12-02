/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cosmic: {
          navy: '#080B24',
          purple: '#17133B',
          violet: '#704DE2',
          'violet-dim': '#5a3dc4',
          cyan: '#74DDF4',
          lavender: '#B6A4FF',
          white: '#F7F8FF',
          gray: '#B7C0D9',
          gold: '#F4B844',
          danger: '#f87171',
        },
        zone: {
          surface: '#38bdf8',
          twilight: '#60a5fa',
          midnight: '#818cf8',
          silent: '#a78bfa',
          trench: '#d946ef',
          abyss: '#fb7185',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        heading: ['Space Grotesk', 'Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'depth-sink': 'depthSink 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(112, 77, 226, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(112, 77, 226, 0.6)' },
        },
        depthSink: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}