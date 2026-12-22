import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";

const whatsappUrl =
  "https://wa.me/5511932911121?text=Olá!%20Vim%20pelo%20site%20e%20quero%20um%20site%20para%20o%20meu%20negócio.";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-section scroll-mt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-12 lg:py-24">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> SITES PARA NEGÓCIOS LOCAIS
          </p>
          <h1 className="mt-7 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            Seu negócio merece <span className="text-accent">um site</span> à
            altura.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sites profissionais para pequenos negócios. Feitos para apresentar
            seu trabalho e facilitar o contato com seus clientes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button-primary"
            >
              Vamos conversar pelo WhatsApp{" "}
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <Link href="#projetos" className="button-secondary">
              Ver projetos <ArrowDown aria-hidden="true" size={15} />
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-3 text-sm text-muted-foreground">
            <span>Atendimento próximo, do primeiro papo à publicação.</span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Composição visual mostrando uma página de site em celular e computador"
        >
          <div className="hero-art-topline">
            <span>PROJETO DIGITAL</span>
            <span>01 / 04</span>
          </div>
          <div className="browser-card">
            <div className="browser-bar">
              <span />
              <span />
              <span />
              <div className="browser-address">seunegocio.com.br</div>
              <MoveUpRight aria-hidden="true" size={14} />
            </div>
            <div className="browser-page">
              <div className="browser-page-nav">
                <span className="mini-brand">SEU NEGÓCIO</span>
                <span>Serviços　 Sobre　 Contato</span>
              </div>
              <div className="browser-page-content">
                <span className="browser-kicker">FEITO PARA VOCÊ</span>
                <span className="browser-headline">
                  Uma presença
                  <br />
                  que faz sentido.
                </span>
                <span className="browser-cta">
                  Conheça nosso trabalho{" "}
                  <ArrowUpRight aria-hidden="true" size={12} />
                </span>
              </div>
              <div className="browser-page-foot">
                <span>DESDE O PRIMEIRO CLIQUE</span>
                <span>● ● ●</span>
              </div>
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note-symbol">↗</span>
            <span>
              Design pensado para
              <br />o seu próximo cliente.
            </span>
          </div>
          <div className="hero-art-caption">
            <span>ESTRATÉGIA</span>
            <span>DESIGN</span>
            <span>DESENVOLVIMENTO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
