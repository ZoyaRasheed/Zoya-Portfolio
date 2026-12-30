"use client";

import { useEffect } from "react";
import { startMotion } from "./engine";

export function Motion() {
  useEffect(() => startMotion(), []);
  return null;
}
