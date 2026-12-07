"use client";
import Translate from "./translate";

import { usePathname } from "next/navigation";
import ThemeToggle from "./theme-toggle";
import LanguageToggle from "./language-toggle";
import { contactEmailLink } from "../contact";

const links = [
  { href: "/", label: "This is me", number: "01" },
  { href: "/proyects", label: "Projects", number: "02" },
  { href: "/cv", label: "CV", number: "03" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const activeNumber = links.find((link) => link.href === pathname)?.number;
  return (
    <nav aria-label="Main navigation" className="site-sidebar hidden xl:flex">
      <div>
        <a href="/" className="sidebar-brand" aria-label="Facundo Furlan, home">
          <span className="sidebar-monogram">F<span>.</span></span>
          <span className="sidebar-brand-copy"><strong>FACUNDO FURLAN</strong><small><Translate text={"GAME DEVELOPER"} /></small></span>
        </a>
        <div className="sidebar-nav-label"><Translate text="EXPLORE" /> {activeNumber && <span> / {activeNumber}</span>}</div>
        <ul className="sidebar-navigation">
          {links.map(({ href, label, number }) => (
            <li key={href}><a href={href} className="sidebar-link" aria-current={pathname === href ? "page" : undefined}><span className="sidebar-link-number">{number}</span><span><Translate text={label} /></span><span className="sidebar-link-arrow" aria-hidden="true">↗</span></a></li>
          ))}
        </ul>
        <div className="sidebar-theme"><ThemeToggle /><LanguageToggle /></div>
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-availability"><span aria-hidden="true" /> <Translate text={"OPEN TO WORK"} /></div>
        <p className="sidebar-contact-label"><Translate text={"LET'S CONNECT"} /></p>
        <a className="sidebar-email" href={contactEmailLink}>facundofurlan7@gmail.com <span aria-hidden="true">↗</span></a>
        <a className="sidebar-phone" href="tel:+543482644200">+54 3482 644200</a>
        <div className="sidebar-socials">
          <a href="https://www.linkedin.com/in/facundo-furlan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/linkedin.svg" alt="" /></a>
          <a href="https://github.com/FacundoFurlan" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src="/github.svg" alt="" /></a>
        </div>
      </div>
    </nav>
  );
}
