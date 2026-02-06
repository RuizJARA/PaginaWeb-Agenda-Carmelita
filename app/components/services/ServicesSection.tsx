'use client'

import React from 'react'
import { Hero } from './Hero'
import { ServiceCard } from './ServiceCard'
import { ScheduleInfo } from './ScheduleInfo'
import { SERVICES, WHATSAPP_URL, WHATSAPP_MESSAGES } from '@/app/lib/constants'
import { Button } from '../ui/Button'

export const ServicesSection: React.FC = () => {
  const handleReserve = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGES.serviceReservation)
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  const handleAvailability = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGES.availabilityInquiry)
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <Hero />
      
      <section id="servicios" className="py-16 px-4 bg-primary-beige">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-brown mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-lg text-primary-brown/80 max-w-2xl mx-auto">
              Disfruta de nuestras instalaciones y servicios diseñados para tu comodidad y entretenimiento
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <ScheduleInfo />
            
            <div className="flex flex-col justify-center items-center bg-primary-white rounded-lg shadow-lg p-6 md:p-8">
              <h3 className="font-heading text-2xl font-bold text-primary-brown mb-4 text-center">
                ¿Listo para reservar?
              </h3>
              <p className="text-primary-brown/80 mb-6 text-center">
                Contáctanos para reservar la cancha o consultar disponibilidad
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleReserve}
                  className="w-full sm:w-auto"
                >
                  Reserva ahora
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleAvailability}
                  className="w-full sm:w-auto"
                >
                  Consulta disponibilidad
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
