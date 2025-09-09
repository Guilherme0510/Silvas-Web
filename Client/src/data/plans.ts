import { Plan } from "../types";

export const plans: Plan[] = [
  {
    id: "basic",
    title: "Plano Básico",
    subtitle: "Ideal para profissionais autônomos",
    features: [
      "Site institucional de até 3 páginas",
      "Design responsivo",
      "Integração com WhatsApp",
      "Entrega em até 10 dias",
      "Suporte inicial de 7 dias",
      "Otimização básica para Google"
    ],
  },
  {
    id: "standard",
    title: "Plano Profissional",
    subtitle: "Mais completo, perfeito para empresas",
    features: [
      "Site completo até 6 páginas",
      "SEO básico",
      "Integração com redes sociais",
      "Formulário de contato avançado",
      "Suporte por 30 dias"
    ],
  },
  {
    id: "premium",
    title: "Plano Premium",
    subtitle: "Para empresas que precisam de algo sob medida",
    features: [
      "Sistema personalizado",
      "Dashboard administrativo",
      "Integrações sob demanda",
      "Hospedagem + domínio inclusos por 1 ano",
      "Suporte dedicado"
    ],
  },
];
