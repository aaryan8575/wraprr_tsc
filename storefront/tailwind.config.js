const path = require("path")
const { fontFamily } = require("tailwindcss/defaultTheme")

module.exports = {
  darkMode: "class",
  presets: [require("@medusajs/ui-preset")],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@medusajs/ui/dist/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        width: "width margin",
        height: "height",
        bg: "background-color",
        display: "display opacity",
        visibility: "visibility",
        padding: "padding-top padding-right padding-bottom padding-left",
      },
      colors: {
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        background: "hsl(var(--background))",
        border: "hsla(var(--border))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        foreground: "hsl(var(--foreground))",
        input: "hsl(var(--input))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        ring: "hsl(var(--ring))",
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        white: {
          DEFAULT: "hsl(var(--white))",
          foreground: "hsl(var(--white-foreground))",
        },
        green: {
          DEFAULT: "hsl(var(--green))",
          foreground: "hsl(var(--green-foreground))",
        },
        gray: {
          DEFAULT: "hsl(var(--gray))",
          foreground: "hsl(var(--gray-foreground))",
        },
        apple: {
          DEFAULT: "hsl(var(--apple))",
          foreground: "hsl(var(--apple-foreground))",
        },
        beige: {
          DEFAULT: "hsl(var(--beige))",
        },
        grey: {
          0: "#FFFFFF",
          5: "#F9FAFB",
          10: "#F3F4F6",
          20: "#E5E7EB",
          30: "#D1D5DB",
          40: "#9CA3AF",
          50: "#6B7280",
          60: "#4B5563",
          70: "#374151",
          80: "#1F2937",
          90: "#111827",
        },
      },
      borderRadius: {
        none: "0px",
        soft: "2px",
        base: "4px",
        rounded: "8px",
        large: "16px",
        circle: "9999px",
      },
      maxWidth: {
        "8xl": "100rem",
      },
      screens: {
        "2xl": "86rem",
        lg: "64rem",
        md: "48rem",
        sm: "40rem",
        xl: "80rem",
        // "2xsmall": "320px",
        // xsmall: "512px",
        // small: "1024px",
        // medium: "1280px",
        // large: "1440px",
        // xlarge: "1680px",
        // "2xlarge": "1920px",
      },
      fontSize: {
        heading1: [
          "clamp(1.88rem, 2.50vw + 1.38rem, 3.38rem)",
          {
            lineHeight: "1.3",
            letterSpacing: "-0.01em",
            fontWeight: "900",
          },
        ],
        heading2: [
          // "clamp(1.31rem,  0.94vw + 1.13rem, 1.88rem)",/
          "clamp(1.5rem, 1.105rem + 2.105vw, 3rem)",
          {
            lineHeight: "1.3",
            letterSpacing: "-0.01em",
            fontWeight: "900",
          },
        ],
        heading3: [
          // "clamp(1.31rem,  0.42vw + 1.23rem, 1.56rem)",
          "clamp(1.375rem, 1.243rem + 0.702vw, 1.875rem)",
          {
            lineHeight: "1.3",
            letterSpacing: "-0.01em",
            fontWeight: "900",
          },
        ],
        heading4: [
          "clamp(1.25rem, 0.27vw + 1.20rem, 1.44rem)",
          {
            lineHeight: "1.3",
            letterSpacing: "-0.01em",
            fontWeight: "900",
          },
        ],
        heading5: [
          // "clamp(1.25rem, 0.625vw + 1.125rem, 1.875rem)", // 30px - 20px
          "clamp(1rem, 0.934rem + 0.351vw, 1.25rem)",
          {
            lineHeight: "clamp(1.625rem, 0.813vw + 1.463rem, 2.438rem)", // ~1.3 ratio
          },
        ],
        heading6: [
          "clamp(1.25rem, 0.625vw + 1.125rem, 1.875rem)", // 30px - 20px
          {
            lineHeight: "clamp(1.625rem, 0.813vw + 1.463rem, 2.438rem)", // ~1.3 ratio
          },
        ],
        subtitle: [
          "clamp(1.00rem, 0.21vw + 0.96rem, 1.13rem)",
          {
            lineHeight: "1.5",
            letterSpacing: "-0.01em",
            fontWeight: "400",
          },
        ],
        body: [
          "clamp(0.88rem, 0.21vw + 0.83rem, 1.00rem)",
          {
            lineHeight: "1.5",
            letterSpacing: "-0.01em",
            fontWeight: "400",
          },
        ],
        caption: [
          "clamp(0.75rem, 0.21vw + 0.71rem, 0.88rem)",
          {
            lineHeight: "1.5",
            letterSpacing: "-0.01em",
            fontWeight: "400",
          },
        ],
        xxs: [
          "clamp(0.63rem, 0.21vw + 0.58rem, 0.75rem)",
          {
            lineHeight: "1.8",
            letterSpacing: "-0.01em",
          },
        ],
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Ubuntu",
          "sans-serif",
        ],
        dm: ["var(--font-dm-sans)", ...fontFamily.sans],
        caslon: ["var(--font-libre-caslon-text)", ...fontFamily.sans],
      },

      spacing: {
        container: `max(
          1.25rem,
          calc((100vw - calc(1280px - 1rem * 2)) / 2)
        )`,
        "sm-container": `max(
					  1rem,
					  calc((100vw - calc(550px - 1rem * 2)) / 2)
					)`,
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        ring: {
          "0%": {
            transform: "rotate(0deg)",
          },
          "100%": {
            transform: "rotate(360deg)",
          },
        },
        "accordion-slide-up": {
          "0%": {
            height: "var(--radix-accordion-content-height)",
            opacity: "1",
          },
          "100%": {
            height: "0",
            opacity: "0",
          },
        },
        "accordion-slide-down": {
          "0%": {
            "min-height": "0",
            "max-height": "0",
            opacity: "0",
          },
          "100%": {
            "min-height": "var(--radix-accordion-content-height)",
            "max-height": "none",
            opacity: "1",
          },
        },

        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        marquee2: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "bounce-left": {
          "0%, 100%": {
            transform: "translateX(-25%)",
            "animation-timing-function": "cubic-bezier(0.8, 0, 1, 1)",
          },
          "50%": {
            transform: "translateX(0)",
            "animation-timing-function": "cubic-bezier(0, 0, 0.2, 1)",
          },
        },
        // enter: {
        //   "0%": { transform: "scale(0.9)", opacity: 0 },
        //   "100%": { transform: "scale(1)", opacity: 1 },
        // },
        // leave: {
        //   "0%": { transform: "scale(1)", opacity: 1 },
        //   "100%": { transform: "scale(0.9)", opacity: 0 },
        // },
      },
      animation: {
        ring: "ring 2.2s cubic-bezier(0.5, 0, 0.5, 1) infinite",
        "fade-in-right":
          "fade-in-right 0.3s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-in-top": "fade-in-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-out-top":
          "fade-out-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "accordion-open":
          "accordion-slide-down 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        "accordion-close":
          "accordion-slide-up 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        enter: "enter 200ms ease-out",
        "bounce-left": "bounce-left 1s infinite",
        marquee: "marquee 30s linear infinite",
        marquee2: "marquee2 30s linear infinite",
        bounce: "bounce 0.8s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-radix")()],
}
