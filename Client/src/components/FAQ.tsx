import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Os sites criados são responsivos?",
    answer: "Sim! Todos os sites e landing pages desenvolvidos pela Silvas Web são responsivos, funcionando perfeitamente em computadores, tablets e smartphones."
  },
  {
    question: "Posso adicionar conteúdos no blog?",
    answer: "Sim! Todos os planos incluem um blog onde você pode publicar postagens, notícias ou novidades sobre seu negócio de forma simples e prática."
  },
  {
    question: "O site terá integração com WhatsApp?",
    answer: "Sim, todos os sites possuem integração com WhatsApp para facilitar o contato dos clientes com sua empresa."
  },
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer: "O prazo depende do plano escolhido, mas geralmente o site é entregue entre 7 a 15 dias úteis, dependendo da complexidade e quantidade de páginas."
  },
  {
    question: "Vocês oferecem suporte após a entrega?",
    answer: "Sim! Todos os planos incluem suporte inicial, garantindo que você consiga gerenciar seu site e blog sem dificuldades."
  },
  {
    question: "Posso solicitar alterações ou melhorias no site?",
    answer: "Sim! Após a entrega, você pode solicitar ajustes e pequenas melhorias conforme necessário, dependendo do plano contratado."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas sobre os serviços de criação de sites, landing pages e blogs da Silvas Web.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full p-5 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                <span className="text-lg font-semibold text-left text-gray-800">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="p-5 bg-white border-t border-gray-100 rounded-b-lg">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
