/**
 * Tailwind configuration file
 * Controls where Tailwind looks for class usage
 */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Amazon-style theme colors
        amazonBlue: "#131921",
        amazonYellow: "#febd69"
      }
    }
  },
  plugins: []
};
