import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand />
        <span>São Paulo, SP</span>
      </div>
    </footer>
  );
}
