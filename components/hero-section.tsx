import Image from "next/image";
import forklift from "../public/images/empilhadeira.jpg";
import { whatsapp } from "../lib/whatsapp";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="titulo">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Engenharia mecânica</p>
          <h1 id="titulo">Manutenção de empilhadeiras <em>em São Paulo</em></h1>
          <p className="hero-description">Revisão programada e diagnóstico no local para empresas com empilhadeiras elétricas e a combustão.</p>
          <a className="button button-primary" href={whatsapp("maintenance")}>Solicitar orçamento</a>
          <p className="coverage">Atendimento na cidade de São Paulo</p>
        </div>
        <div className="hero-photo">
          <Image src={forklift} alt="Empilhadeira laranja em um galpão industrial" fill preload sizes="(max-width: 760px) 100vw, (max-width: 1280px) 50vw, 620px" />
        </div>
      </div>
    </section>
  );
}
