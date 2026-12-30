import localFont from "next/font/local";

const body = localFont({
  src: "./host-grotesk-latin-wght-normal.woff2",
  weight: "300 800",
  variable: "--font-body",
});

export const fontClassName = () => body.variable;
