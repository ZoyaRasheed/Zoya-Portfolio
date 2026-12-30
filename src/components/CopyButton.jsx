"use client";

import { useEffect, useRef, useState } from "react";

export function CopyButton({ text, labels, className }) {
  const [state, setState] = useState("idle");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button className={className} type="button" onClick={copy}>
      {labels[state]}
    </button>
  );
}
