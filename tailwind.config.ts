import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6e0',
          400: '#2dd4bf',
          600: '#0d9488',
          800: '#115e59',
          900: '#0f3d38',
        },
        surface: {
          DEFAULT: '#0f172a',
          card: '#1e293b',
          border: '#334155',
          muted: '#94a3b8',
        }
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      typography: (theme: any) => ({
        DEFAULT: {
          css: {
            color: theme('colors.slate.300'),
            h2: {
              color: theme('colors.white'),
              borderLeftWidth: '4px',
              borderLeftColor: theme('colors.brand.400'),
              paddingLeft: theme('spacing.4'),
              marginTop: theme('spacing.12'),
              marginBottom: theme('spacing.6'),
            },
            h3: {
              color: theme('colors.white'),
            },
            strong: {
              color: theme('colors.white'),
            },
            a: {
              color: theme('colors.brand.400'),
              '&:hover': {
                color: theme('colors.brand.200'),
              },
            },
            'ul > li::marker': {
              color: theme('colors.brand.400'),
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
