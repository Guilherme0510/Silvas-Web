import { BenefitsSection } from '@/components/benefits-section'
import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { ProcessSection } from '@/components/process-section'
import { ProjectsSection } from '@/components/projects-section'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <BenefitsSection />
      <ProjectsSection />
      <ProcessSection />
      <ContactSection />
    </main>
  )
}
