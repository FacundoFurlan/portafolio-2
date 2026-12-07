"use client";

import { useEffect } from "react";

export default function CursorGlow() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let x = -1000;
    let y = -1000;
    let targetX = -1000;
    let targetY = -1000;
    let active = false;

    const update = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      root.style.setProperty("--cursor-x", `${x}px`);
      root.style.setProperty("--cursor-y", `${y}px`);
      frame = Math.hypot(targetX - x, targetY - y) > 0.1 ? requestAnimationFrame(update) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        x = targetX;
        y = targetY;
        active = true;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };
    const hide = () => {
      active = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      root.style.removeProperty("--cursor-x");
      root.style.removeProperty("--cursor-y");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      if (frame) cancelAnimationFrame(frame);
      root.style.removeProperty("--cursor-x");
      root.style.removeProperty("--cursor-y");
    };
  }, []);
  return null;
}
