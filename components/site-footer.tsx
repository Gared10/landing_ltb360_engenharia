import { sectionLinks } from "../lib/navigation";
import { whatsappContact } from "../lib/whatsapp";
import { Brand } from "./brand";

const email = "contato@ltbengenharia360.com.br";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand />
        <nav className="footer-column" aria-labelledby="footer-navigation">
          <h2 id="footer-navigation">Navegação</h2>
          {sectionLinks.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <div className="footer-column">
          <h2>Contato</h2>
          <span>São Paulo, SP</span>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={whatsappContact}>WhatsApp (11) 95985-6400</a>
        </div>
      </div>
    </footer>
  );
}
