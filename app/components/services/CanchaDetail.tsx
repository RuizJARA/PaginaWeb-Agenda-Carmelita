'use client'

import React from 'react'
import Image from 'next/image'
import { ScheduleInfo } from './ScheduleInfo'
import { Button } from '../ui/Button'
import { WHATSAPP_URL, WHATSAPP_MESSAGES } from '@/app/lib/constants'

export const CanchaDetail: React.FC = () => {
  const handleReserve = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGES.serviceReservation)
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="cancha-detail" className="py-16 px-4 bg-primary-beige">
      <div className="max-w-6xl mx-auto">
        {/* Image Section */}
        <div className="mb-8 rounded-lg overflow-hidden shadow-xl">
          <div className="relative w-full h-[400px] md:h-[500px]">
            <Image
              src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200&q=80"
              alt="Cancha de fútbol 7 vs 7"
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
            Cancha de fútbol adecuada para un enfrentamiento de <strong>7 vs 7</strong>, lista para que disfrutes con tus amigos y familiares, además incluye baños y parqueadero totalmente <strong className="font-bold">GRATIS</strong>.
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
