/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        sun: {
          300: '#FFE566',
          400: '#FFD700',
          500: '#F5C400',
        },
        teal: {
          soft: '#7ECEC4',
          mid: '#4DBFB3',
          deep: '#2BA99B',
        },
        coral: '#FF6B6B',
        ink: '#1A1A2E',
        'ink-light': '#3D3D5C',
        'off-white': '#FAFAF7',
        'warm-gray': '#F2F0EB',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite reverse',
        'slide-up': 'slideUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'bounce-x': 'bounceX 1.2s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        bounceX: {
          '0%,100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(6px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: 0.8 },
          '100%': { transform: 'scale(1.6)', opacity: 0 },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(26,26,46,0.08)',
        'card-hover': '0 12px 40px rgba(26,26,46,0.15)',
        'yellow': '6px 6px 0px #F5C400',
        'yellow-sm': '4px 4px 0px #F5C400',
        'teal': '6px 6px 0px #4DBFB3',
      },
    },
  },
  plugins: [],
}
