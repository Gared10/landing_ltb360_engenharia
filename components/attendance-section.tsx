import { whatsapp } from "../lib/whatsapp";

export function AttendanceSection() {
  return (
    <section className="section attendance" aria-labelledby="atendimento">
      <div className="container attendance-grid">
        <h2 id="atendimento" tabIndex={-1}>Como funciona o atendimento</h2>
        <div>
          <ol className="attendance-steps">
            <li>
              <h3>Envie os dados pelo WhatsApp</h3>
              <p>Informe o bairro, a marca e o modelo da empilhadeira e descreva o que você precisa.</p>
            </li>
            <li>
              <h3>A equipe avalia a solicitação</h3>
              <p>A equipe confirma se atende o equipamento e orienta você sobre o próximo passo.</p>
            </li>
            <li>
              <h3>Combine o diagnóstico no local</h3>
              <p>Quando necessário, a equipe combina com você uma visita ao endereço da empilhadeira.</p>
            </li>
          </ol>
          <a className="button button-primary attendance-quote" href={whatsapp("maintenance")}>Solicitar orçamento</a>
        </div>
      </div>
    </section>
  );
}
