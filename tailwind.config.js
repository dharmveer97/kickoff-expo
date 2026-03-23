/** @type {import('tailwindcss').Config} */
const { platformSelect, platformColor, hairlineWidth } = require("nativewind/theme");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: platformSelect({
          ios: platformColor("systemBlue"),
          android: platformColor("?android:colorPrimary"),
          default: "#208AEF",
        }),
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
    },
  },
  plugins: [],
}

