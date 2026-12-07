"use client";

import { useEffect, useRef, useState } from "react";
import Translate from "./translate";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updatePosition = () => {
      setVisible(window.scrollY > 300);
      const footer = document.querySelector(".home-footer");
      if (buttonRef.current && footer) {
        if (window.matchMedia("(max-width: 760px)").matches) {
          buttonRef.current.style.removeProperty("--footer-clearance");
          return;
        }
        const clearance = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top + 16);
        buttonRef.current.style.setProperty("--footer-clearance", `${clearance}px`);
      }
    };
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  function scrollToTop() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <button ref={buttonRef} type="button" className={`back-to-top${visible ? " is-visible" : ""}`} onClick={scrollToTop} tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      <span className="sr-only"><Translate text="Back to top" /></span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
    </button>
  );
}
