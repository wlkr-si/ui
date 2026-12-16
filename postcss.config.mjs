// Tailwind runs first, then StyleX writes the CSS for every stylex.create call into the @stylex directive in
// app/stylex.css, so Tailwind's own CSS step never rewrites StyleX output.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    "@stylexjs/postcss-plugin": {
      include: ["registry/wlkr/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "app/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
      useCSSLayers: false,
    },
  },
};

export default config;
