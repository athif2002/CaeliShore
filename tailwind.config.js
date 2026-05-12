/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Caeli Shore brand palette */
        'green-deep':   '#1B3A2A',
        'green-mid':    '#2D5240',
        'green-light':  '#3D6B52',
        'amber':        '#C97A3A',
        'amber-light':  '#E8A85A',
        'amber-pale':   '#F5D9A8',
        'river':        '#4A6B7A',
        'river-light':  '#6A8B9A',
        'ivory':        '#F5EFE0',
        'ivory-dark':   '#EDE5CC',
        'charcoal':     '#1A1918',
        'charcoal-mid': '#2A2826',
        'terracotta':   '#8B4A35',
        /* shadcn CSS variable tokens (used by /components/ui components) */
        background:     'hsl(var(--background))',
        foreground:     'hsl(var(--foreground))',
        border:         'hsl(var(--border))',
        muted: {
          DEFAULT:    'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter:  '-0.02em',
        widest:   '0.25em',
      },
      animation: {
        'chevron':  'chevronBounce 2s ease-in-out infinite',
        'fade-in':  'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
      },
      keyframes: {
        chevronBounce: { '0%,100%': { transform: 'translateY(0)', opacity: '0.7' }, '50%': { transform: 'translateY(6px)', opacity: '1' } },
        fadeIn:        { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:       { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
