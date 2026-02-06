'use client'

import React from 'react'
import Image from 'next/image'
import { Card, CardContent, Typography, Box } from '@mui/material'
import { Button } from '../components/ui/Button'
import { WHATSAPP_URL } from '../lib/constants'

export default function EstadiaPage() {
  const handleCasaReserve = () => {
    const message = encodeURIComponent('Hola, me gustaría reservar la casa familiar')
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  const handleApartamentoReserve = () => {
    const message = encodeURIComponent('Hola, me gustaría reservar un apartamento')
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-primary-beige flex items-center justify-center p-4 py-12">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Casa Familiar */}
          <Card
            className="h-full transition-all duration-300 hover:shadow-2xl overflow-hidden"
            sx={{
              borderRadius: 2,
              backgroundColor: '#FFFFFF',
            }}
          >
            <Box
              className="relative w-full h-[300px]"
              sx={{
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                alt="Casa familiar campestre"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Box>
            <CardContent className="p-6">
              <Typography
                variant="h4"
                component="h3"
                className="font-heading font-bold text-primary-brown mb-4 text-center"
                sx={{
                  fontFamily: 'var(--font-montserrat)',
                  color: '#8B6F4E',
                  fontWeight: 700,
                }}
              >
                Casa Familiar
              </Typography>
              <Typography
                variant="body1"
                className="text-primary-brown/80 mb-6 text-center"
                sx={{
                  fontFamily: 'var(--font-poppins)',
                  color: 'rgba(139, 111, 78, 0.8)',
                  lineHeight: 1.8,
                }}
              >
                Casa con disponibilidad de cocina y sus implementos, además de 3 habitaciones amuebladas. Cada habitación cuenta con una cama doble, televisor, armario e internet. Una habitación cuenta con baño privado y las otras dos habitaciones cuentan con baño compartido.
              </Typography>
              <div className="text-center">
                <Button
                  onClick={handleCasaReserve}
                  variant="primary"
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 text-lg shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300"
                  style={{ animation: 'bounce 2s infinite' }}
                >
                  Reservar ahora
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Apartamentos */}
          <Card
            className="h-full transition-all duration-300 hover:shadow-2xl overflow-hidden"
            sx={{
              borderRadius: 2,
              backgroundColor: '#FFFFFF',
            }}
          >
            <Box
              className="relative w-full h-[300px]"
              sx={{
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Apartamentos campestres"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Box>
            <CardContent className="p-6">
              <Typography
                variant="h4"
                component="h3"
                className="font-heading font-bold text-primary-brown mb-4 text-center"
                sx={{
                  fontFamily: 'var(--font-montserrat)',
                  color: '#8B6F4E',
                  fontWeight: 700,
                }}
              >
                Apartamentos
              </Typography>
              <Typography
                variant="body1"
                className="text-primary-brown/80 mb-6 text-center"
                sx={{
                  fontFamily: 'var(--font-poppins)',
                  color: 'rgba(139, 111, 78, 0.8)',
                  lineHeight: 1.8,
                }}
              >
                Cuentan con cocina, cama doble, baño privado, armario, televisor, internet y una increíble vista hacia la naturaleza y la ciudad.
              </Typography>
              <div className="text-center">
                <Button
                  onClick={handleApartamentoReserve}
                  variant="primary"
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 text-lg shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300"
                  style={{ animation: 'bounce 2s infinite' }}
                >
                  Reservar ahora
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
