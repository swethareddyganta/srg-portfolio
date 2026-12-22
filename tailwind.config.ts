import type { Config } from "tailwindcss"

type OpacityHelperOptions = {
  opacityValue?: string
}

/**
 * Lets a CSS variable storing space-separated "r g b" channels work with
 * Tailwind's color-opacity modifiers (e.g. bg-black/50), and stay reactive
 * to the roast/latte theme class on <html>.
 */
function withOpacity(variable: string) {
  return ({ opacityValue }: OpacityHelperOptions) => {
    if (opacityValue !== undefined) {
      return `rgb(var(${variable}) / ${opacityValue})`
    }
    return `rgb(var(${variable}))`
  }
}

function shadeScale(name: string, reactiveShades: number[], fixedShades: number[]) {
  const scale: Record<string, ReturnType<typeof withOpacity>> = {}
  for (const shade of reactiveShades) {
    scale[shade] = withOpacity(`--${name}-${shade}`)
  }
  for (const shade of fixedShades) {
    scale[shade] = withOpacity(`--${name}-${shade}`)
  }
  return scale
}

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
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
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        // Coffee palette: these alias Tailwind's own color names so every
        // existing bg-black / text-white / bg-purple-500 / etc className in
        // the codebase repaints as coffee tones, and flips with the
        // roast/latte theme, without touching each component.
        // Tailwind's own Config type predates function-valued (opacity
        // aware) colors, so this block is cast past that type gap below.
        black: withOpacity("--black"),
        white: withOpacity("--white"),
        gray: shadeScale("gray", [300, 400, 500], [50, 100, 200, 600, 700, 800, 900, 950]),
        purple: shadeScale("purple", [300, 400], [50, 100, 200, 500, 600, 700, 800, 900, 950]),
        violet: shadeScale("violet", [300, 400], [50, 100, 200, 500, 600, 700, 800, 900, 950]),
        blue: shadeScale("blue", [300, 400], [50, 100, 200, 500, 600, 700, 800, 900, 950]),
        fuchsia: shadeScale("fuchsia", [300, 400], [50, 100, 200, 500, 600, 700, 800, 900, 950]),
      } as unknown as Record<string, string | Record<string, string>>,
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
