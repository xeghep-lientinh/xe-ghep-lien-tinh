/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: { extend: { colors: { ink: '#121212', gold: '#ffcc00' }, boxShadow: { gold: '0 10px 35px rgba(255,204,0,.18)' } } },
  plugins: []
};
