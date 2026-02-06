'use client'

import React from 'react'
import { RoomCard } from './RoomCard'
import { PriceCard } from './PriceCard'
import { PromoBadge } from './PromoBadge'
import { ROOMS, WHATSAPP_URL, WHATSAPP_MESSAGES, PROMOTIONS } from '@/app/lib/constants'
import { Button } from '../ui/Button'

export const StaySection: React.FC = () => {
  const handleReserve = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGES.stayReservation)
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  const roomsWithCapacity4 = ROOMS.filter((room) => room.capacity === 4)
  const roomsWithCapacity2 = ROOMS.filter((room) => room.capacity === 2)

  return (
    <section id="estadia" className="py-16 px-4 bg-primary-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-brown mb-4">
            Nuestras Habitaciones
          </h2>
          <p className="text-lg text-primary-brown/80 max-w-2xl mx-auto mb-6">
            5 habitaciones amuebladas cómodas y acogedoras para tu descanso
          </p>
          
          {/* Scarcity indicators */}
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            <PromoBadge variant="scarcity" text="Cupos limitados" />
            <PromoBadge variant="scarcity" text="Últimas habitaciones" />
          </div>
        </div>

        {/* Price Card and Promotions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            {/* Promotions Section */}
            <div className="bg-primary-beige rounded-lg p-6 mb-6">
              <h3 className="font-heading text-2xl font-bold text-primary-brown mb-4">
                Promociones Especiales
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 border border-primary-green/20">
                  <PromoBadge variant="discount" text={`${PROMOTIONS.comboStayCourt.discount}% OFF`} />
                  <h4 className="font-heading font-semibold text-primary-brown mt-2 mb-1">
                    {PROMOTIONS.comboStayCourt.title}
                  </h4>
                  <p className="text-sm text-primary-brown/70">
                    {PROMOTIONS.comboStayCourt.description}
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-primary-green/20">
                  <PromoBadge variant="discount" text={`${PROMOTIONS.earlyBooking.discount}% OFF`} />
                  <h4 className="font-heading font-semibold text-primary-brown mt-2 mb-1">
                    {PROMOTIONS.earlyBooking.title}
                  </h4>
                  <p className="text-sm text-primary-brown/70">
                    {PROMOTIONS.earlyBooking.description}
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-primary-green/20">
                  <PromoBadge variant="offer" text="Especial" />
                  <h4 className="font-heading font-semibold text-primary-brown mt-2 mb-1">
                    {PROMOTIONS.familyOffer.title}
                  </h4>
                  <p className="text-sm text-primary-brown/70">
                    {PROMOTIONS.familyOffer.description}
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-primary-green/20">
                  <PromoBadge variant="offer" text="Grupos" />
                  <h4 className="font-heading font-semibold text-primary-brown mt-2 mb-1">
                    {PROMOTIONS.groupDiscount.title}
                  </h4>
                  <p className="text-sm text-primary-brown/70">
                    {PROMOTIONS.groupDiscount.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <PriceCard />
        </div>

        {/* Rooms Grid */}
        <div className="mb-12">
          <h3 className="font-heading text-2xl font-bold text-primary-brown mb-6">
            Habitaciones para 4 personas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {roomsWithCapacity4.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                showPromo={room.id === 'room1'}
                promoText="Popular"
              />
            ))}
          </div>

          <h3 className="font-heading text-2xl font-bold text-primary-brown mb-6">
            Habitaciones para 2 personas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roomsWithCapacity2.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                showPromo={room.id === 'room3'}
                promoText="Recomendada"
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary-beige rounded-lg p-8 md:p-12 text-center">
          <h3 className="font-heading text-3xl md:text-4xl font-bold text-primary-brown mb-4">
            ¿Listo para reservar tu estadía?
          </h3>
          <p className="text-lg text-primary-brown/80 mb-8 max-w-2xl mx-auto">
            Contáctanos ahora y disfruta de la tranquilidad de Finca La Carmelita.
            Aprovecha nuestras promociones especiales y reserva con anticipación.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={handleReserve}
            className="px-12"
          >
            Reserva tu estadía ahora
          </Button>
        </div>
      </div>
    </section>
  )
}
