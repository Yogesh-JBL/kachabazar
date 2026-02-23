const colors = require("tailwindcss/colors");
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/layout/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    fontFamily: {
      sans: ["Inter", "system-ui", "sans-serif"],
      serif: ["Outfit", "Inter", "sans-serif"],
      DejaVu: ["DejaVu Sans", "Arial", "sans-serif"],
    },
    extend: {
      colors: {
        dark: {
          900: "#0a0a0f",
          800: "#12121a",
          700: "#1a1a2e",
          600: "#22223a",
          500: "#2a2a42",
          400: "#3a3a52",
          300: "#4a4a62",
          200: "#6a6a82",
          100: "#9a9ab2",
        },
        neon: {
          cyan: "#00f5ff",
          purple: "#bf5af2",
          pink: "#ff2d55",
          green: "#30d158",
          blue: "#0a84ff",
          orange: "#ff9f0a",
        },
        glass: {
          white: "rgba(255, 255, 255, 0.08)",
          light: "rgba(255, 255, 255, 0.12)",
          medium: "rgba(255, 255, 255, 0.18)",
          border: "rgba(255, 255, 255, 0.12)",
        },
      },
      height: {
        header: "560px",
      },
      backgroundImage: {
        "page-header": "url('/page-header-bg.jpg')",
        "contact-header": "url('/page-header-bg-2.jpg')",
        subscribe: "url('/subscribe-bg.jpg')",
        "app-download": "url('/app-download.jpg')",
        cta: "url('/cta-bg.png')",
        "cta-1": "url('/cta/cta-bg-1.png')",
        "cta-2": "url('/cta/cta-bg-2.png')",
        "cta-3": "url('/cta/cta-bg-3.png')",
        "hero-gradient": "radial-gradient(ellipse at 50% 0%, rgba(0,245,255,0.15) 0%, transparent 60%)",
        "section-gradient": "linear-gradient(180deg, #0a0a0f 0%, #12121a 50%, #0a0a0f 100%)",
      },
      boxShadow: {
        neon: "0 0 20px rgba(0, 245, 255, 0.3), 0 0 60px rgba(0, 245, 255, 0.1)",
        "neon-purple": "0 0 20px rgba(191, 90, 242, 0.3), 0 0 60px rgba(191, 90, 242, 0.1)",
        "neon-green": "0 0 20px rgba(48, 209, 88, 0.3), 0 0 60px rgba(48, 209, 88, 0.1)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.4)",
        "3d": "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255,255,255,0.1)",
        "float": "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite alternate",
        shimmer: "shimmer 2s linear infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "slide-in-right": "slide-in-right 0.4s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotateX(0deg)" },
          "50%": { transform: "translateY(-20px) rotateX(2deg)" },
        },
        "glow-pulse": {
          "0%": { boxShadow: "0 0 20px rgba(0, 245, 255, 0.2)" },
          "100%": { boxShadow: "0 0 40px rgba(0, 245, 255, 0.4), 0 0 80px rgba(0, 245, 255, 0.1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
  ],
};
