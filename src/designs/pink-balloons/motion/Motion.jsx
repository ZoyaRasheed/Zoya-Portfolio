"use client";

import { useEffect } from "react";
import { startMotion } from "./engine";

export function Motion({ techBalls }) {
  useEffect(() => startMotion({ techBalls }), [techBalls]);
  return null;
}
