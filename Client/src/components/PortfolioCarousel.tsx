"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay"; // ⬅️ importa o plugin
import dsHairLogo from "../assets/logos/logo-dshair.jpg";
import bbFestasLogo from "../assets/logos/logo-bbfestas.png";
import credTechLogo from "../assets/logos/logo-cred.png";
import tfLogo from "../assets/logos/logo-tf.png";
import tfGestaoLogo from "../assets/logos/logo-tfGestao.png";
import fazTudoLogo from "../assets/logos/logo-fazTudo.png";

const portfolioItems = [
  { id: 1, title: "DS Hair", url: "https://ds-hair.vercel.app/", image: dsHairLogo },
  { id: 2, title: "BB Festas", url: "https://www.bbfestas.com/", image: bbFestasLogo },
  { id: 3, title: "Cred Tech Demo", url: "https://cred-tech-demo.vercel.app/", image: credTechLogo },
  { id: 4, title: "TF Energia", url: "https://tfenergia.com.br/", image: tfLogo },
  { id: 5, title: "TF Gestão de Tráfego", url: "https://tfgestaodetrafego.com.br/", image: tfGestaoLogo },
  { id: 6, title: "Faz Tudo Soluções", url: "https://faz-tudo-solucoes.vercel.app/", image: fazTudoLogo },
];

const PortfolioCarousel: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nosso Portfólio</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Confira alguns dos sites que desenvolvemos para nossos clientes.
          </p>
        </div>

        <Carousel
          className="relative"
          plugins={[
            Autoplay({
              delay: 1500, 
              stopOnInteraction: true, 
              playOnInit: true,
              
            }),
          ]}
        >
          <CarouselContent className="grid grid-flow-col auto-cols-[400px] gap-6">
            {portfolioItems.map((item) => (
              <CarouselItem key={item.id}>
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-40 h-40 object-contain mb-4 rounded-lg shadow-sm"
                    />
                    <Button asChild variant="outline" className="w-full">
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        Visitar Site
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100">
            ◀
          </CarouselPrevious>
          <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100">
            ▶
          </CarouselNext>
        </Carousel>
      </div>
    </section>
  );
};

export default PortfolioCarousel;
