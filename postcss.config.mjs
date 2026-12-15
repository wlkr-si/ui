// StyleX writes the CSS for every stylex.create call into the @stylex directive in app/globals.css, then Tailwind runs.
const config = {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["registry/wlkr/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "app/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
      useCSSLayers: false,
    },
    "@tailwindcss/postcss": {},
  },
};

export default config;
