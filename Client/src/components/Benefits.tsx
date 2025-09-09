/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { benefitsData } from "../data/Benefits";

const Benefits: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Por que escolher a Silvas Web?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Potencialize o crescimento do seu negócio com soluções digitais
            personalizadas e profissionais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefitsData.map((benefit: any) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className={`${benefit.bgColor} p-6 rounded-lg text-center transition-all duration-300 hover:shadow-lg`}
              >
                <div
                  className={`${benefit.iconBg} w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4`}
                >
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
