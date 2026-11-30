import Image from "next/image";
import services from "../public/images/servicos.jpg";

export function MaintenanceSection() {
  return (
    <section className="section maintenance" aria-labelledby="manutencao">
      <div className="container maintenance-grid">
        <div>
          <h2 id="manutencao" tabIndex={-1}>Manutenção preventiva e corretiva</h2>
          <p className="section-intro">Atendemos empilhadeiras elétricas e a combustão. Informe a marca e o modelo no contato para confirmar o atendimento ao seu equipamento.</p>
          <div className="maintenance-list">
            <article>
              <h3>Manutenção preventiva</h3>
              <p>Revisão programada para identificar desgaste e reduzir o risco de falhas e paradas inesperadas.</p>
            </article>
            <article>
              <h3>Manutenção corretiva</h3>
              <p>Diagnóstico e reparo quando a empilhadeira já apresenta uma falha. Se ela parar no galpão, a equipe pode ir até o endereço para diagnosticar a falha no local.</p>
            </article>
          </div>
          <a className="section-link" href="#atendimento">Como funciona o atendimento</a>
        </div>
        <Image className="maintenance-photo" src={services} alt="Material da LTB360 Engenharia sobre manutenção preventiva, corretiva e assistência técnica" sizes="(max-width: 520px) 91vw, (max-width: 760px) 480px, (max-width: 1392px) 34vw, 477px" />
      </div>
    </section>
  );
}
