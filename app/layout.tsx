import type { Metadata } from 'next'
import { Montserrat, Poppins } from 'next/font/google'
import { Providers } from './providers'
import './styles/globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Finca La Carmelita - Turismo Rural y Descanso',
  description: 'Descubre la tranquilidad en Finca La Carmelita. Disfruta de nuestra cancha de fútbol, habitaciones cómodas y un ambiente natural perfecto para relajarte. Reserva tu estadía ahora.',
  keywords: ['finca turística', 'turismo rural', 'cancha de fútbol', 'habitaciones', 'descanso', 'Colombia'],
  authors: [{ name: 'Finca La Carmelita' }],
  openGraph: {
    title: 'Finca La Carmelita - Turismo Rural y Descanso',
    description: 'Descubre la tranquilidad en Finca La Carmelita. Disfruta de nuestra cancha de fútbol, habitaciones cómodas y un ambiente natural perfecto para relajarte.',
    type: 'website',
    locale: 'es_CO',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${montserrat.variable} ${poppins.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
