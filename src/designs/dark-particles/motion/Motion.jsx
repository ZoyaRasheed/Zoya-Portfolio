"use client";

import { useEffect } from "react";
import { startMotion } from "./engine";

if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  import.meta.turbopackHot?.dispose(() => window.location.reload());
}

export function Motion() {
  useEffect(() => startMotion(), []);
  return null;
}
