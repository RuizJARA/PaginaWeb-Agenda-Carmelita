'use client'

import React from 'react'
import { AccessTime } from '@mui/icons-material'
import { SERVICE_HOURS } from '@/app/lib/constants'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-brown text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Horarios de Atención */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <AccessTime className="text-primary-green text-2xl" />
              <h3 className="font-heading text-xl font-bold">
                Horarios de Atención
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="font-medium">{SERVICE_HOURS.weekdays.days}</span>
                <span>
                  {SERVICE_HOURS.weekdays.open} - {SERVICE_HOURS.weekdays.close}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="font-medium">{SERVICE_HOURS.sunday.days}</span>
                <span>
                  {SERVICE_HOURS.sunday.open} - {SERVICE_HOURS.sunday.close}
                </span>
              </div>
            </div>
          </div>

          {/* Términos y Condiciones */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">
              Términos y Condiciones
            </h3>
            <div className="space-y-2 text-sm text-white/90">
              <p>
                • Las reservas están sujetas a disponibilidad.
              </p>
              <p>
                • Se requiere confirmación previa para garantizar el servicio.
              </p>
              <p>
                • Los precios pueden variar según temporada y disponibilidad.
              </p>
              <p>
                • Se solicita respetar las instalaciones y el horario establecido.
              </p>
              <p>
                • Para cancelaciones, contactar con al menos 24 horas de anticipación.
              </p>
              <p>
                • Finca La Carmelita se reserva el derecho de admisión.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/80">
          <p>© {new Date().getFullYear()} Finca La Carmelita. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
