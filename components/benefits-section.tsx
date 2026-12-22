import { ArrowUpRight, Gauge, MapPin, Smartphone, RefreshCw } from 'lucide-react'

const benefits = [
  { icon: Smartphone, title: 'Rápido no celular', description: 'Uma experiência leve e agradável em qualquer tela.' },
  { icon: ArrowUpRight, title: 'WhatsApp direto', description: 'Um caminho simples entre conhecer e chamar você.' },
  { icon: MapPin, title: 'Pronto para o Google', description: 'Uma base bem estruturada para sua presença online.' },
  { icon: RefreshCw, title: 'Fácil de atualizar', description: 'Conteúdo claro para acompanhar seu negócio.' },
]

export function BenefitsSection() {
  return (
    <section aria-labelledby="benefits-title" className="benefits-section">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">BOM DESIGN, SEM COMPLICAÇÃO</p>
            <h2 id="benefits-title" className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">O essencial, bem feito.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Uma presença digital que trabalha junto com a rotina do seu negócio.</p>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article key={title} className="benefit-item bg-panel p-6 sm:p-7">
              <Icon aria-hidden="true" className="text-accent" size={20} strokeWidth={1.7} />
              <h3 className="mt-5 font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
