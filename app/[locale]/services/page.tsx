import { getTranslations } from 'next-intl/server'
import PageHeader from '@/components/PageHeader'
import ServicesList from '@/components/ServicesList'
import Process from '@/components/Process'
import CTA from '@/components/CTA'

export default async function ServicesPage() {
  const t = await getTranslations('services')

  return (
    <div className="min-h-screen">
      <PageHeader 
        title={t('title')} 
        subtitle={t('subtitle')} 
        description=""
      />
      <ServicesList />
      <Process />
      <CTA />
    </div>
  )
}
