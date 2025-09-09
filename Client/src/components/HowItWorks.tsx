import React from 'react';
import { UserCheck, Code, Monitor, CheckCircle } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      title: "1. Briefing e Planejamento",
      description:
        "Reunimos informações sobre seu negócio, objetivos e requisitos do projeto para criar um planejamento eficiente.",
      icon: UserCheck,
    },
    {
      title: "2. Design e Protótipo",
      description:
        "Desenvolvemos o layout e protótipos interativos do site ou sistema, garantindo uma experiência visual intuitiva.",
      icon: Monitor,
    },
    {
      title: "3. Desenvolvimento",
      description:
        "Transformamos o design em código funcional, construindo o site ou sistema com tecnologias modernas e seguras.",
      icon: Code,
    },
    {
      title: "4. Testes e Lançamento",
      description:
        "Realizamos testes rigorosos, corrigimos possíveis erros e publicamos o site ou sistema, pronto para uso.",
      icon: CheckCircle,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Funciona</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Um processo estruturado de 4 etapas para criar sites e sistemas profissionais.
          </p>
        </div>
        <div className="max-w-7xl mx-auto relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-blue-200 -translate-y-1/2 z-0"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white mb-4 shadow-lg">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md text-center w-full">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
