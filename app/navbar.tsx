"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Translate from "./_components/translate";
import ThemeToggle from "./_components/theme-toggle";
import LanguageToggle from "./_components/language-toggle";
import { contactEmailLink } from "./contact";

const menuItems = [
  { label: "This is me", href: "/", number: "01" },
  { label: "Projects", href: "/proyects", number: "02" },
  { label: "CV", href: "/cv", number: "03" },
];

export default function NavBarPerso() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const activeNumber = menuItems.find((item) => item.href === pathname)?.number;

  useEffect(() => {
    if (!isMenuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <nav aria-label="Mobile navigation" className="mobile-navigation xl:hidden">
      <div className="mobile-navigation-bar">
        <a className="mobile-brand" href="/" onClick={() => setIsMenuOpen(false)}>
          <span className="mobile-monogram" aria-hidden="true">F<span>.</span></span>
          <span className="mobile-brand-copy"><strong>FACUNDO FURLAN</strong><small><Translate text="GAME DEVELOPER" /></small></span>
        </a>
        <button ref={toggleRef} type="button" className="mobile-menu-toggle" aria-expanded={isMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span><Translate text={isMenuOpen ? "Close menu" : "Menu"} /></span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{isMenuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
        </button>
      </div>
      <div id="mobile-menu" hidden={!isMenuOpen} className="mobile-menu">
        <p className="mobile-menu-label"><Translate text="EXPLORE" /> {activeNumber && <span> / {activeNumber}</span>}</p>
        <ul className="mobile-menu-links">
          {menuItems.map(({ label, href, number }) => (
            <li key={href}><a className="mobile-menu-link" href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setIsMenuOpen(false)}><span className="mobile-link-number">{number}</span><span><Translate text={label} /></span><span className="mobile-link-arrow" aria-hidden="true">↗</span></a></li>
          ))}
        </ul>
        <div className="mobile-preferences"><ThemeToggle /><LanguageToggle /></div>
        <div className="mobile-contact">
          <p className="mobile-contact-label"><Translate text="LET'S CONNECT" /></p>
          <a href={contactEmailLink} className="mobile-email">facundofurlan7@gmail.com <span aria-hidden="true">↗</span></a>
          <div className="mobile-socials">
            <a href="https://www.linkedin.com/in/facundo-furlan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/linkedin.svg" alt="" /></a>
            <a href="https://github.com/FacundoFurlan" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src="/github.svg" alt="" /></a>
          </div>
        </div>
      </div>
    </nav>
  );
}
