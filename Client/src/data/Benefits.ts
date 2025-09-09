import { TrendingUp, Users, Clock, BarChart4 } from "lucide-react";

export interface Benefit {
  title: string;
  description: string;
  icon: typeof TrendingUp;
  bgColor: string;
  iconBg: string;
}

export const benefitsData: Benefit[] = [
  {
    title: "Crescimento do Negócio",
    description:
      "Desenvolvemos sistemas e sites que aumentam sua presença digital e atraem mais clientes.",
    icon: TrendingUp,
    bgColor: "bg-blue-50",
    iconBg: "bg-blue-100",
  },
  {
    title: "Soluções Personalizadas",
    description:
      "Criamos sistemas sob medida para atender às necessidades específicas do seu negócio.",
    icon: Users,
    bgColor: "bg-green-50",
    iconBg: "bg-green-100",
  },
  {
    title: "Entrega Ágil",
    description:
      "Entregamos projetos com rapidez e qualidade para que você não perca oportunidades.",
    icon: Clock,
    bgColor: "bg-yellow-50",
    iconBg: "bg-yellow-100",
  },
  {
    title: "Suporte e Manutenção",
    description:
      "Oferecemos suporte contínuo para garantir o funcionamento perfeito dos seus sistemas.",
    icon: BarChart4,
    bgColor: "bg-red-50",
    iconBg: "bg-red-100",
  },
];
