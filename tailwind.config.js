/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          DEFAULT: '#0D7377',
          light: '#14A0A5',
          dark: '#084749',
          pale: '#E8F4F4',
        },
        coral: {
          DEFAULT: '#FF6B6B',
          light: '#FF8E8E',
          dark: '#E85555',
          pale: '#FFF0F0',
        },
        sage: {
          DEFAULT: '#87A878',
          light: '#A8C499',
          dark: '#5E7A52',
          pale: '#F0F5ED',
        },
        sand: {
          DEFAULT: '#FDFCF8',
          warm: '#F5F0E8',
          deep: '#E8E0D4',
        },
        ink: {
          DEFAULT: '#1A1A2E',
          muted: '#4A4A5E',
          light: '#7A7A8E',
        },
        accent: {
          teal: '#14B8A6',
          amber: '#F59E0B',
          rose: '#F43F5E',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'bounce-gentle': 'bounce-gentle 3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
        'float-slow': 'float-slow 4s ease-in-out infinite',
        'float-card': 'float-card 5s ease-in-out infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'morph': 'morph-shape 8s ease-in-out infinite',
        'star-spin': 'star-spin 12s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-ring': 'pulse-ring 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-card': {
          '0%, 100%': { transform: 'translateY(0px) rotate(1deg)' },
          '50%': { transform: 'translateY(-8px) rotate(-0.5deg)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'morph-shape': {
          '0%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
        'star-spin': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(32px) scale(0.97)', filter: 'blur(4px)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)', filter: 'blur(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(13, 115, 119, 0.08)',
        'medium': '0 8px 30px rgba(13, 115, 119, 0.12)',
        'strong': '0 12px 40px rgba(13, 115, 119, 0.15)',
        'coral': '0 4px 0 #E85555, 0 8px 24px rgba(255, 107, 107, 0.25)',
      },
    },
  },
  plugins: [],
};