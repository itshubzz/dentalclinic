import { getTranslations } from 'next-intl/server'
import PageHeader from '@/components/PageHeader'
import BiographyContent from '@/components/BiographyContent'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Achievements from '@/components/Achievements'

export default async function BiographyPage() {
  const t = await getTranslations('biography')

  return (
    <div className="min-h-screen">
      <PageHeader 
        title={t('title')} 
        subtitle={t('subtitle')} 
        description={t('description')} 
      />
      <BiographyContent />
      <Education />
      <Experience />
      <Achievements />
    </div>
  )
}
