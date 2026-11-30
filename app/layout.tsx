import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manutenção de empilhadeiras em São Paulo | LTB360 Engenharia",
  description: "Manutenção preventiva e corretiva, diagnóstico no local, locação e venda de peças para empilhadeiras na cidade de São Paulo.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
