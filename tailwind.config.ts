import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark Industrial Corporate Palette
        navy: {
          DEFAULT: '#111820',
          light: '#1C2733',
          dark: '#0B0F14',
        },
        brand: {
          DEFAULT: '#F28C28',
          light: '#FFA448',
          dark: '#D97616',
        },
        industrial: {
          bg: '#0B0F14',
          secondary: '#111820',
          card: '#151E28',
          elevated: '#1C2733',
          border: '#293746',
          text: '#F5F7FA',
          muted: '#A7B3C2',
          blue: '#3C82C5',
          success: '#22C55E',
        },
        tealbrand: {
          DEFAULT: '#3C82C5',
          light: '#5A9BD8',
          dark: '#2B679E',
        },
        lightbg: 'rgb(var(--lightbg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted2: 'rgb(var(--muted2) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        heading: 'rgb(var(--heading) / <alpha-value>)',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        ring: 'hsl(var(--ring))',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
};
export default config;
