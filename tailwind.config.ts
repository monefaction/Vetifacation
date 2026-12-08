import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", md: "1.5rem", xl: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        vet: {
          deepTeal: "rgb(var(--vet-deep-teal-rgb) / <alpha-value>)",
          richTeal: "rgb(var(--vet-rich-teal-rgb) / <alpha-value>)",
          aqua: "rgb(var(--vet-aqua-rgb) / <alpha-value>)",
          orange: "rgb(var(--vet-orange-rgb) / <alpha-value>)",
          tangerine: "rgb(var(--vet-tangerine-rgb) / <alpha-value>)",
          gold: "rgb(var(--vet-gold-rgb) / <alpha-value>)",
          sage: "rgb(var(--vet-sage-rgb) / <alpha-value>)",
          freshSage: "rgb(var(--vet-fresh-sage-rgb) / <alpha-value>)",
          sky: "rgb(var(--vet-sky-rgb) / <alpha-value>)",
          blue: "rgb(var(--vet-blue-rgb) / <alpha-value>)",
          warmCream: "rgb(var(--vet-warm-cream-rgb) / <alpha-value>)",
          cream: "rgb(var(--vet-cream-rgb) / <alpha-value>)",
          ivory: "rgb(var(--vet-ivory-rgb) / <alpha-value>)",
          white: "rgb(var(--vet-white-rgb) / <alpha-value>)",
          body: "rgb(var(--vet-body-rgb) / <alpha-value>)",
          muted: "rgb(var(--vet-muted-rgb) / <alpha-value>)"
        }
      },
      borderRadius: { xl: "var(--radius-card)", lg: "var(--radius-control)", md: "calc(var(--radius-control) - 4px)" },
      boxShadow: { card: "var(--shadow-card)", lift: "var(--shadow-lift)" },
      fontFamily: { sans: ["var(--font-lora)", "Georgia", "serif"], body: ["var(--font-lora)", "Georgia", "serif"], lora: ["var(--font-lora)", "Georgia", "serif"], display: ["var(--font-cormorant)", "Georgia", "serif"], subheading: ["var(--font-cormorant)", "Georgia", "serif"], cormorant: ["var(--font-cormorant)", "Georgia", "serif"] },
      maxWidth: { content: "var(--container-max)" }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
