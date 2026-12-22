import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#contato', label: 'Contato' },
]

const whatsappUrl = 'https://wa.me/5511932911121?text=Olá!%20Vim%20pelo%20site%20e%20quero%20um%20site%20para%20o%20meu%20negócio.'

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-7xl flex-col px-5 sm:px-8 lg:px-12">
        <div className="flex h-[76px] items-center justify-between">
          <Link href="#inicio" aria-label="Silvas Web — início" className="brand-mark">
            <span className="brand-name">SILVAS</span>
            <span className="brand-subtitle">W E B</span>
          </Link>
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="header-cta">
            <span className="hidden sm:inline">Pedir orçamento</span>
            <span className="sm:hidden">Orçamento</span>
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
        <nav aria-label="Navegação mobile" className="mobile-nav -mx-1 flex gap-6 overflow-x-auto pb-4 md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link shrink-0">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
