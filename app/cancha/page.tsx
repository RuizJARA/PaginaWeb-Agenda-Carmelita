'use client'

import React from 'react'
import Image from 'next/image'
import { Button } from '../components/ui/Button'
import { WHATSAPP_URL, WHATSAPP_MESSAGES } from '../lib/constants'

export default function CanchaPage() {
  const handleReserve = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGES.serviceReservation)
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-primary-beige flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-lg shadow-2xl overflow-hidden">
        {/* Image Header */}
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

        {/* Content */}
        <div className="p-8 md:p-12">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-brown text-center mb-6">
            Cancha de Fútbol
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-primary-brown/90 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
            Cancha de fútbol adecuada para un enfrentamiento de <strong>7 vs 7</strong>, lista para que disfrutes con tus amigos y familiares, además incluye baños y parqueadero totalmente <strong className="font-bold">GRATIS</strong>.
          </p>

          {/* Reserve Button with enhanced effect */}
          <div className="text-center">
            <Button
              onClick={handleReserve}
              variant="primary"
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white px-16 py-5 text-xl font-bold shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 animate-pulse"
            >
              Reservar ahora
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
