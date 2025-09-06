/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        mint: "#C6F6D5",
        sky: "#0EA5E9",
        amber: "#F59E0B",
        stone: "#F6F7FB",
        ink: "#0B1020",
        panel: "#FFFFFF",
        border: "#E6E8EF"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)"
      },
      borderRadius: {
        xl2: "1rem"
      }
    }
  },
  plugins: []
}
