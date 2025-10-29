import { getTranslations } from 'next-intl/server'
import PageHeader from '@/components/PageHeader'
import ContactInfo from '@/components/ContactInfo'
import ContactForm from '@/components/ContactForm'
import Map from '@/components/Map'

export default async function ContactPage() {
  const t = await getTranslations('contact')

  return (
    <div className="min-h-screen">
      <PageHeader 
        title={t('title')} 
        subtitle={t('subtitle')} 
        description={t('description')} 
      />
      <ContactInfo />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ContactForm />
          <Map />
        </div>
      </div>
    </div>
  )
}
