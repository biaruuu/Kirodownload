const color = (name) => `hsl(var(--${name}))`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: color('background'),
        foreground: color('foreground'),
        card: { DEFAULT: color('card'), foreground: color('foreground') },
        primary: { DEFAULT: color('primary'), foreground: color('primary-foreground') },
        secondary: { DEFAULT: color('secondary'), foreground: color('foreground') },
        muted: { DEFAULT: color('secondary'), foreground: color('muted-foreground') },
        border: color('border'),
        ring: color('primary'),
      },
      borderRadius: { lg: '10px', md: '6px', sm: '4px' },
      fontFamily: { sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'] },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        drift: { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(-50%)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        drift: 'drift 40s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
