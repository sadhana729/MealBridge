/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme Dynamic Color Tokens mapped to CSS variables
        primary: {
          DEFAULT: 'var(--color-primary)',
          light: 'var(--color-primary-light)',
          dark: 'var(--color-primary-dark)',
          subtle: 'var(--color-primary-subtle)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)',
          dark: 'var(--color-accent-dark)',
          subtle: 'var(--color-accent-subtle)',
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)',
          light: 'var(--color-secondary-light)',
          dark: 'var(--color-secondary-dark)',
          subtle: 'var(--color-secondary-subtle)',
        },
        surface: {
          DEFAULT: 'var(--color-background)',
          alt: 'var(--color-surface-alt)',
          card: 'var(--color-surface-card)',
          border: 'var(--color-border)',
        },
        ink: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
          subtle: 'var(--color-text-subtle)',
        },

        // Backward compatibility mappings so existing components automatically adopt the new theme!
        forest: {
          DEFAULT: 'var(--color-primary)',
          light: 'var(--color-primary-light)',
          dark: 'var(--color-primary-dark)',
        },
        sage: {
          DEFAULT: 'var(--color-secondary)',
          light: 'var(--color-secondary-light)',
          dark: 'var(--color-secondary-dark)',
        },
        cream: {
          DEFAULT: 'var(--color-background)',
          light: 'var(--color-surface-card)',
          dark: 'var(--color-surface-alt)',
        },
        terracotta: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)',
          dark: 'var(--color-accent-dark)',
        },
        sand: {
          DEFAULT: 'var(--color-border)',
          light: 'var(--color-surface-alt)',
          dark: 'var(--color-secondary-subtle)',
        },
        charcoal: {
          DEFAULT: 'var(--color-text)',
          light: 'var(--color-text-muted)',
          dark: 'var(--color-text)',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
