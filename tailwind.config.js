/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
        inter:   ['Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
        // Legacy (kept for compatibility)
        syne:    ['Space Grotesk', 'sans-serif'],
        manrope: ['Inter', 'sans-serif'],
      },
      colors: {
        cyan:   '#00D4FF',
        violet: '#8B5CF6',
        aurora: {
          bg:    '#020510',
          glass: 'rgba(255,255,255,0.055)',
        },
      },
      transitionTimingFunction: {
        'aurora': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
