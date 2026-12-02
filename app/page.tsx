import { AttendanceSection } from "../components/attendance-section";
import { DifferencesSection } from "../components/differences-section";
import { HeroSection } from "../components/hero-section";
import { MaintenanceSection } from "../components/maintenance-section";
import { ServicesSection } from "../components/services-section";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function Home() {
  return (
    <div id="inicio">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection />
        <MaintenanceSection />
        <DifferencesSection />
        <AttendanceSection />
        <ServicesSection />
      </main>
      <SiteFooter />
      <SpeedInsights />
    </div>
  );
}
