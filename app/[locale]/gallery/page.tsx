import { getTranslations } from 'next-intl/server'
import PageHeader from '@/components/PageHeader'
import GalleryGrid from '@/components/GalleryGrid'
import BeforeAfter from '@/components/BeforeAfter'

export default async function GalleryPage() {
  const t = await getTranslations('gallery')

  return (
    <div className="min-h-screen">
      <PageHeader 
        title={t('title')} 
        subtitle={t('subtitle')} 
        description={t('description')} 
      />
      <GalleryGrid />
      <BeforeAfter />
    </div>
  )
}
