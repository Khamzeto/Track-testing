import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        'surface-hover': "hsl(var(--surface-hover))",
        text: {
          primary: "hsl(var(--text-primary))",
          secondary: "hsl(var(--text-secondary))",
          tertiary: "hsl(var(--text-tertiary))",
        },
        border: {
          DEFAULT: "hsl(var(--border))",
          hover: "hsl(var(--border-hover))",
        },
        status: {
          pending: "hsl(var(--status-pending))",
          'pending-bg': "hsl(var(--status-pending-bg))",
          'in-progress': "hsl(var(--status-in-progress))",
          'in-progress-bg': "hsl(var(--status-in-progress-bg))",
          done: "hsl(var(--status-done))",
          'done-bg': "hsl(var(--status-done-bg))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          bg: "hsl(var(--destructive-bg))",
        },
        interactive: {
          DEFAULT: "hsl(var(--interactive))",
          hover: "hsl(var(--interactive-hover))",
          bg: "hsl(var(--interactive-bg))",
        },
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      transitionDuration: {
        fast: "var(--transition-fast)",
        base: "var(--transition-base)",
        slow: "var(--transition-slow)",
      },
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-warm': 'var(--gradient-warm)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
