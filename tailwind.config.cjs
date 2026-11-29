/** @type {import('tailwindcss').Config}*/
const config = {
  plugins: [require('@tailwindcss/typography')],

  theme: {
    extend: {
      fontFamily: {
        tty: ['"Perfect DOS VGA 437"']
      }
    }
  }
};

module.exports = config;
