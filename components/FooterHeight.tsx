"use client";

import { useEffect } from "react";

/** Writes the real footer height into --footer-h so the last section and footer share one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const root = document.documentElement;
    const write = () => root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    write();
    const ro = new ResizeObserver(write);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
