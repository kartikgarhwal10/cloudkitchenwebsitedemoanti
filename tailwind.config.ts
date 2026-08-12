import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#111827",      // Deep charcoal/almost black
          darker: "#0A0D14",
          surface: "#1F2937",
          cream: "#FDFBF7",     // Warm cream background
          creamDark: "#F4EFE6",
          orange: "#FF5200",    // Food orange
          orangeHover: "#E04800",
          orangeLight: "#FFF1EB",
          red: "#E23744",       // Warm food red
          green: "#16A34A",     // Veg green
          greenLight: "#DCFCE7",
          veg: "#0E8E42",
          nonveg: "#D32F2F",
          gold: "#F59E0B",
          gray: {
            50: "#F9FAFB",
            100: "#F3F4F6",
            200: "#E5E7EB",
            300: "#D1D5DB",
            400: "#9CA3AF",
            500: "#6B7280",
            600: "#4B5563",
            700: "#374151",
            800: "#1F2937",
            900: "#111827",
          }
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        heading: ["var(--font-outfit)", "Outfit", "sans-serif"],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(17, 24, 39, 0.06), 0 2px 6px -1px rgba(17, 24, 39, 0.04)',
        'card-hover': '0 20px 30px -10px rgba(255, 82, 0, 0.12), 0 10px 15px -3px rgba(0, 0, 0, 0.05)',
        'floating': '0 12px 36px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 25px rgba(255, 82, 0, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.3s ease-out forwards',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
