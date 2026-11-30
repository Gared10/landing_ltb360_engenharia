import { whatsapp } from "../lib/whatsapp";

export function ServicesSection() {
  return (
    <section className="section" aria-labelledby="locacao-pecas">
      <div className="container">
        <h2 id="locacao-pecas" tabIndex={-1}>Locação e peças</h2>
        <div className="services-grid">
          <article>
            <h3>Locação de empilhadeiras</h3>
            <p>Precisa de um equipamento temporário? Informe o tipo de empilhadeira e o período desejado.</p>
            <a className="button button-secondary" href={whatsapp("rental")}>Consultar disponibilidade</a>
          </article>
          <article>
            <h3>Venda de peças</h3>
            <p>Envie o nome do componente e os dados da empilhadeira para consultar a peça.</p>
            <a className="button button-secondary" href={whatsapp("parts")}>Consultar peças</a>
          </article>
        </div>
      </div>
    </section>
  );
}
