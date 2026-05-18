/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FBF8F3",
          100: "#F6F1E7",
          200: "#EBE3D2",
        },
        forest: {
          50: "#EBF2EC",
          500: "#2C5E40",
          600: "#234C33",
          700: "#1F3D2B",
          800: "#152A1E",
          900: "#0B1B12",
        },
        tomato: {
          400: "#E45B66",
          500: "#D9434E",
          600: "#B83440",
          700: "#90252F",
        },
        coffee: {
          300: "#C2A98E",
          500: "#7A5C40",
          700: "#4A3722",
          900: "#2B1F11",
        },
        ink: {
          900: "#181410",
          700: "#2E2823",
          500: "#5C5249",
          300: "#A29A91",
        },
      },
      fontFamily: {
        display: ["Inter_700Bold", "system-ui", "sans-serif"],
        sans: ["Inter_500Medium", "system-ui", "sans-serif"],
        body: ["Inter_400Regular", "system-ui", "sans-serif"],
      },
      borderRadius: {
        bowl: "20px",
        plate: "28px",
      },
      boxShadow: {
        soft: "0 6px 24px rgba(20, 14, 8, 0.08)",
      },
    },
  },
  plugins: [],
};
