export const whatsappContact = "https://wa.me/5511959856400";

const messages = {
  maintenance: "Olá! Gostaria de solicitar um orçamento de manutenção de empilhadeira. Bairro: ___ | Marca: ___ | Modelo: ___ | Motivo do contato: ___",
  rental: "Olá! Gostaria de consultar a disponibilidade de locação de empilhadeira. Equipamento: ___ | Período: ___",
  parts: "Olá! Gostaria de consultar uma peça para empilhadeira. Componente: ___ | Marca: ___ | Modelo: ___",
};

export function whatsapp(service: keyof typeof messages) {
  return `${whatsappContact}?text=${encodeURIComponent(messages[service])}`;
}
