"use client";

export default function LanguageToggle() {
  function toggleLanguage() {
    const root = document.documentElement;
    const next = root.lang === "es" ? "en" : "es";
    root.lang = next;
    try { localStorage.setItem("portfolio-language", next); } catch { /* Storage can be unavailable. */ }
  }
  return (
    <button type="button" className="language-toggle" onClick={toggleLanguage}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.7 5.5 3.7 9s-1.2 6.5-3.7 9c-2.5-2.5-3.7-5.5-3.7-9S9.5 5.5 12 3Z" /></svg>
      <span className="lang-en">Español</span><span className="lang-es">English</span>
    </button>
  );
}
