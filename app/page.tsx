import { Hero } from './components/services/Hero'
import { ServicesMenu } from './components/services/ServicesMenu'
import { Footer } from './components/layout/Footer'
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ServicesMenu />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
