import { getTranslations } from 'next-intl/server'
import Hero from '@/components/Hero'
import Welcome from '@/components/Welcome'
import Services from '@/components/Services'
import DentalTourism from '@/components/DentalTourism'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'

export default async function HomePage() {
  const t = await getTranslations('home')

  return (
    <main className="min-h-screen">
      <Hero />
      <Welcome />
      <Services />
      <DentalTourism />
      <Testimonials />
      <CTA />
    </main>
  )
}
