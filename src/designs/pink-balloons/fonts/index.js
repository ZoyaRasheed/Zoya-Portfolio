import localFont from "next/font/local";

const display = localFont({
  src: "./bagel-fat-one-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-display",
});
const body = localFont({
  src: "./figtree-latin-wght-normal.woff2",
  weight: "300 900",
  variable: "--font-body",
});

export const fontClassName = () => `${display.variable} ${body.variable}`;
