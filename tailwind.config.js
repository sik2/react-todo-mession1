/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // 정적 html파일 (있으면)
    "./src/**/*.{js,jsx,ts,tsx}", // src 폴더 안의 모든 JS/TS/JSX/TSX 파일
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
