import { PageContainer } from '@/components/layout/PageContainer'
import { HeroSection } from './components/HeroSection'
import { FeaturedWorkSection } from './components/FeaturedWorkSection'
import { ExperienceSection } from './components/ExperienceSection'
import { SkillsSection } from './components/SkillsSection'
import { LabSection } from './components/LabSection'
import { EducationSection } from './components/EducationSection'
import { ContactSection } from './components/ContactSection'
import { PageMetadata } from '@/components/shared/PageMetadata'

export function HomePage() {
  return (
    <PageContainer>
      <PageMetadata path="/" />
      <HeroSection />
      <FeaturedWorkSection />
      <ExperienceSection />
      <SkillsSection />
      <LabSection />
      <EducationSection />
      <ContactSection />
    </PageContainer>
  )
}
