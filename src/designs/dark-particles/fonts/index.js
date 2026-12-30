import localFont from "next/font/local";

const body = localFont({
  src: "./jost-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-body",
});
const heading = localFont({
  src: "./fraunces-latin-full-normal.woff2",
  weight: "100 900",
  variable: "--font-heading",
});
const script = localFont({
  src: "./damion-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-script",
});

export const fontClassName = () => `${body.variable} ${heading.variable} ${script.variable}`;
