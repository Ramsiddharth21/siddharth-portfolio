/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#08090B',
        surface: '#101114',
        surface2: '#16171B',
        border: '#22242A',
        muted: '#9CA0AA',
        ink: '#F5F6F7',
        violet: {
          DEFAULT: '#7C6CFF',
          soft: '#9F92FF',
        },
        cyan: {
          DEFAULT: '#45D8FF',
          soft: '#8FE9FF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #7C6CFF 0%, #45D8FF 100%)',
        'grad-radial': 'radial-gradient(circle at 50% 0%, rgba(124,108,255,0.18), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(124,108,255,0.25)',
        card: '0 8px 30px rgba(0,0,0,0.35)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        float: 'float 11s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
