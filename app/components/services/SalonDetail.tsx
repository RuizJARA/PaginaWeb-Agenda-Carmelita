'use client'

import React from 'react'
import Image from 'next/image'
import { ScheduleInfo } from './ScheduleInfo'
import { Button } from '../ui/Button'
import { WHATSAPP_URL } from '@/app/lib/constants'

export const SalonDetail: React.FC = () => {
  const handleReserve = () => {
    const message = encodeURIComponent('Hola, me gustaría reservar el salón de eventos')
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="salon-detail" className="py-16 px-4 bg-primary-beige">
      <div className="max-w-6xl mx-auto">
        {/* Image Section */}
        <div className="mb-8 rounded-lg overflow-hidden shadow-xl">
          <div className="relative w-full h-[400px] md:h-[500px]">
            <Image
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80"
              alt="Salón de eventos"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <p className="text-lg text-primary-brown/90 leading-relaxed text-center max-w-3xl mx-auto">
            Adecuado para fiestas y reuniones familiares, incluye parrilla para asados y múltiples mesas con sus respectivas sillas. El salón de eventos cuenta con una capacidad máxima de <strong>80 personas</strong>.
          </p>
        </div>

        {/* Schedule */}
        <div className="mb-8">
          <ScheduleInfo />
        </div>

        {/* Reserve Button */}
        <div className="text-center">
          <Button
            onClick={handleReserve}
            variant="primary"
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 text-lg"
          >
            Reservar ahora
          </Button>
        </div>
      </div>
    </section>
  )
}
