import Image from "next/image";
import facilitation from "../public/images/facilidade.jpg";
import speed from "../public/images/agilidade.png";
import quality from "../public/images/verificacao_qualidade.png";

const differences = [
  {
    image: facilitation,
    title: "Facilidade para resolver o problema",
    description:
      "A equipe analisa os dados da empilhadeira e o motivo do contato para orientar o próximo passo. Quando necessário, combina uma visita para diagnosticar a falha no local.",
  },
  {
    image: speed,
    title: "Agilidade na execução",
    description:
      "A equipe considera o impacto da parada da empilhadeira na sua operação ao avaliar a solicitação.",
  },
  {
    image: quality,
    title: "Verificação da qualidade das peças",
    description:
      "A própria equipe da LTB360 confere a qualidade das peças para empilhadeiras.",
  },
];

export function DifferencesSection() {
  return (
    <section className="section differences" aria-labelledby="diferenciais">
      <div className="container">
        <h2 id="diferenciais" tabIndex={-1}>
          Diferenciais da LTB360
        </h2>
        <div className="differences-grid">
          {differences.map(({ image, title, description }) => (
            <article key={title}>
              <Image
                className="difference-image"
                src={image}
                alt=""
                sizes="(max-width: 760px) 91vw, (max-width: 1392px) 30vw, 400px"
              />
              <div className="difference-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
