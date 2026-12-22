const steps = [
  { number: '01', title: 'Conversa', text: 'Entendo seu negócio, seus objetivos e o que você precisa.' },
  { number: '02', title: 'Proposta', text: 'Você recebe uma proposta clara, feita para o seu projeto.' },
  { number: '03', title: 'Criação', text: 'Desenho e desenvolvo seu site com você por perto.' },
  { number: '04', title: 'Publicação', text: 'Seu site vai ao ar, pronto para ser compartilhado.' },
]

export function ProcessSection() {
  return (
    <section id="como-funciona" className="process-section scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-xl">
          <p className="eyebrow">DO PRIMEIRO PAPO AO AR</p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-5xl">Direto ao ponto.<br /><span className="text-accent">Sem mistério.</span></h2>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {steps.map((step) => (
            <article key={step.number} className="process-step">
              <span className="process-number">{step.number}</span>
              <h3 className="mt-5 text-xl font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
