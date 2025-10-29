import { getTranslations } from 'next-intl/server'
import PageHeader from '@/components/PageHeader'
import AboutContent from '@/components/AboutContent'
import Team from '@/components/Team'
import Values from '@/components/Values'

export default async function AboutPage() {
  const t = await getTranslations('about')

  return (
    <div className="min-h-screen">
      <PageHeader 
        title={t('title')} 
        subtitle={t('subtitle')} 
        description={t('description')} 
      />
      <AboutContent />
      <Team />
      <Values />
    </div>
  )
}
