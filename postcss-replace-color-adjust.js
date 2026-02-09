/**
 * PostCSS plugin: replace deprecated `color-adjust` with `print-color-adjust`
 * to fix autoprefixer deprecation warning (e.g. from @tailwindcss/forms).
 */
module.exports = function () {
  return {
    postcssPlugin: "replace-color-adjust",
    Declaration(decl) {
      if (decl.prop === "color-adjust") {
        decl.prop = "print-color-adjust";
      }
    },
  };
};
module.exports.postcss = true;
