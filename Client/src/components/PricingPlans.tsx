import React from 'react';
import PlanCard from './PlanCard';
import { plans } from '../data/plans';

const PricingPlans: React.FC = () => {

  
  return (
    <section id="planos" className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Escolha o Plano Ideal para o Seu Negócio</h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        A Silvas Web oferece planos de criação de sites e landing pages profissionais. 
        Todos os planos incluem integração com WhatsApp, design responsivo e blog para você publicar conteúdos e promover sua marca online.
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {plans.map((plan) => (
        <PlanCard 
          key={plan.id} 
          plan={plan} 
        />
      ))}
    </div>
    

  </div>
</section>

  );
};

export default PricingPlans;