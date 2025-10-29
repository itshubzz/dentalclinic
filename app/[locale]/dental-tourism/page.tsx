import { getTranslations } from 'next-intl/server'
import PageHeader from '@/components/PageHeader'
import TourismHero from '@/components/TourismHero'
import WhyChoose from '@/components/WhyChoose'
import Packages from '@/components/Packages'
import Process from '@/components/Process'
import CTA from '@/components/CTA'

export default async function DentalTourismPage() {
  const t = await getTranslations('dentalTourism')

  return (
    <div className="min-h-screen">
      <PageHeader 
        title={t('title')} 
        subtitle={t('subtitle')} 
        description={t('description')} 
      />
      <TourismHero />
      <WhyChoose />
      <Packages />
      <Process />
      <CTA />
    </div>
  )
}
