import { ArrowUpRight, Camera, Mail, MessageCircle } from 'lucide-react'

const whatsappUrl = 'https://wa.me/5511932911121?text=Olá!%20Vim%20pelo%20site%20e%20quero%20um%20site%20para%20o%20meu%20negócio.'

export function ContactSection() {
  return (
    <>
      <section id="contato" className="contact-section scroll-mt-20">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="contact-panel">
            <div className="relative z-10 max-w-2xl">
              <p className="eyebrow text-accent">SEU PRÓXIMO PASSO COMEÇA AQUI</p>
              <h2 className="mt-4 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-6xl">Vamos colocar seu negócio na internet?</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">Me conta o que você faz. A gente conversa sobre o site ideal para o seu momento.</p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-primary mt-8">
                <MessageCircle aria-hidden="true" size={17} /> Chamar no WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="contact-orbit" aria-hidden="true"><span>S</span><span>W</span></div>
          </div>
          <div className="contact-details">
            <a href="mailto:guissilval005@gmail.com" className="contact-link"><Mail aria-hidden="true" size={17} /><span><small>E-MAIL</small>guissilval005@gmail.com</span><ArrowUpRight aria-hidden="true" size={15} /></a>
            <a href="https://instagram.com/silvasweb" target="_blank" rel="noreferrer" className="contact-link"><Camera aria-hidden="true" size={17} /><span><small>INSTAGRAM</small>@silvasweb</span><ArrowUpRight aria-hidden="true" size={15} /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="contact-link"><MessageCircle aria-hidden="true" size={17} /><span><small>WHATSAPP</small>(11) 93291-1121</span><ArrowUpRight aria-hidden="true" size={15} /></a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} Silvas Web.</span>
          <a href="#inicio" className="footer-top-link">Voltar ao início ↑</a>
        </div>
      </footer>
    </>
  )
}
