"use client";
import Translate from "./translate";

export default function ThemeToggle() {
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Storage can be unavailable. */ }
  }

  return (
    <button type="button" onClick={toggleTheme} className="theme-toggle">
      <span className="theme-option-light"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg><Translate text={"Light mode"} /></span>
      <span className="theme-option-dark"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8.5" /></svg><Translate text={"Dark mode"} /></span>
    </button>
  );
}
