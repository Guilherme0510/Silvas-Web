import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    name: "DS Hair",
    category: "Beleza & cuidado",
    image: "/projects/logo-dshair.jpg",
    alt: "Imagem ilustrativa de salão de beleza para substituir pela imagem do projeto DS Hair",
    link: "https://ds-hair.vercel.app/"
  },
  {
    name: "BB Festas",
    category: "Eventos & celebrações",
    image: "/projects/logo-bbfestas.png",
    alt: "Imagem ilustrativa de decoração de festa para substituir pela imagem do projeto BB Festas",
    link: "https://www.bbfestas.com/"
  },
  {
    name: "TF Gestão de Trafego",
    category: "Marketing & Trafego Pago",
    image: "/projects/logo-tfGestao.png",
    alt: "",
    link: "https://tfgestaodetrafego.com.br/"
  },
  {
    name: "Faz Tudo Soluções",
    category: "Serviços para o lar",
    image: "/projects/logo-fazTudo.png",
    alt: "Imagem ilustrativa de manutenção residencial para substituir pela imagem do projeto Faz Tudo Soluções",
    link: "https://faz-tudo-solucoes.vercel.app/"
  },
];

export function ProjectsSection() {
  return (
    <section id="projetos" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">TRABALHOS SELECIONADOS</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-5xl">
              Projetos que ganham vida.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Cada negócio tem uma história. O site certo ajuda a contar a sua.
          </p>
        </div>
        <div className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-4 lg:mt-14 lg:gap-x-7 lg:gap-y-12">
          {projects.map((project, index) => (
            <article key={project.name} className="project-card group">
              <Link href={project.link} className="block">
              <div className="project-image-wrap">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
                  className="project-image"
                />
                <span className="project-index">0{index + 1}</span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium tracking-tight">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.category}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  size={19}
                />
              </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
