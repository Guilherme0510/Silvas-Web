import React from "react";
import { CheckCircle } from "lucide-react";
import { Plan } from "../types";

interface PlanCardProps {
  plan: Plan;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan }) => {
  const isPopular = plan.id === "standard";

  // Mensagem personalizada conforme o plano
  const message = `Olá Silva's Web, gostaria de saber mais sobre o ${plan.title}.`;
  const whatsappLink = `https://wa.me/5511932911121?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={`
      bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl
      ${isPopular ? "border-2 border-blue-500 relative" : "border border-gray-200"}
    `}
    >
      {isPopular && (
        <div className="absolute top-0 right-0 bg-blue-500 text-white py-1 px-4 text-sm font-bold transform translate-x-8 translate-y-2 rotate-45">
          Popular
        </div>
      )}

      {/* Header */}
      <div className={`p-6 ${isPopular ? "bg-blue-50" : ""}`}>
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.title}</h3>
          <p className="text-gray-600">{plan.subtitle}</p>
        </div>
      </div>

      {/* Features */}
      <div className="p-6 border-t border-gray-200 bg-gray-50 h-full">
        <ul className="space-y-3">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            mt-6 block w-full py-3 px-4 rounded-lg font-bold text-center transition-colors duration-200 
            ${
              isPopular
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50"
            }
          `}
        >
          Solicitar Orçamento
        </a>
      </div>
    </div>
  );
};

export default PlanCard;
