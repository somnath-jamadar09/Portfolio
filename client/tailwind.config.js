/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#ffffff',
          dark: '#0f172a',
          card: 'rgba(255, 255, 255, 0.9)',
          border: 'rgba(226, 232, 240, 0.8)',
          glow: '#0284c7',
          accent: '#059669',
          purple: '#7c3aed',
          pink: '#db2777',
          blue: '#2563eb',
        },
        slate: {
          850: '#151f32',
          950: '#0b0f19',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 6s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        'spin-reverse-slow': 'spinReverse 16s linear infinite',
        'gradient-x': 'gradientX 10s ease infinite',
        'shimmer': 'shimmer 2.5s infinite',
        'shimmer-fast': 'shimmer 1.5s infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'bounce-subtle': 'bounceSubtle 3s ease-in-out infinite',
        'border-beam': 'borderBeam 4s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.3', filter: 'blur(20px)' },
          '50%': { opacity: '0.65', filter: 'blur(32px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.5deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-1.5deg)' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        gradientX: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        borderBeam: {
          '0%': { 'offset-distance': '0%' },
          '100%': { 'offset-distance': '100%' },
        }
      },
      boxShadow: {
        'neon-cyan': '0 4px 20px rgba(14, 165, 233, 0.2)',
        'neon-emerald': '0 4px 20px rgba(16, 185, 129, 0.2)',
        'neon-purple': '0 4px 20px rgba(139, 92, 246, 0.2)',
        'neon-yellow': '0 4px 20px rgba(234, 179, 8, 0.2)',
        'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.06)',
        'subtle': '0 2px 10px rgba(15, 23, 42, 0.04)',
        'card': '0 10px 30px -5px rgba(15, 23, 42, 0.05), 0 4px 12px -2px rgba(15, 23, 42, 0.025)',
        'card-hover': '0 20px 35px -5px rgba(15, 23, 42, 0.08), 0 8px 16px -4px rgba(15, 23, 42, 0.04)',
        'solid-dark': '0 4px 14px rgba(15, 23, 42, 0.2)',
      }
    },
  },
  plugins: [],
}
