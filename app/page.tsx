import { AttendanceSection } from "../components/attendance-section";
import { Brand } from "../components/brand";
import { DifferencesSection } from "../components/differences-section";
import { HeroSection } from "../components/hero-section";
import { MaintenanceSection } from "../components/maintenance-section";
import { ServicesSection } from "../components/services-section";
import { SiteFooter } from "../components/site-footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header" id="inicio">
        <div className="container header-inner">
          <Brand />
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <HeroSection />
        <MaintenanceSection />
        <DifferencesSection />
        <AttendanceSection />
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  );
}
