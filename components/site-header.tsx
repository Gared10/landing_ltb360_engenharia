"use client";

import { useRef, useState } from "react";
import { sectionLinks } from "../lib/navigation";
import { whatsapp } from "../lib/whatsapp";
import { Brand } from "./brand";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="container header-inner">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-controls="menu-principal"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
        <nav id="menu-principal" className="site-nav" aria-label="Menu principal" data-open={menuOpen}>
          {sectionLinks.filter((link) => !link.footerOnly).map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button button-primary header-quote" href={whatsapp("maintenance")}>
          Solicitar Orçamento
        </a>
      </div>
    </header>
  );
}
