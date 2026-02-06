'use client'

import React from 'react'
import { Card, CardContent, Typography, Box } from '@mui/material'
import { cn } from '@/app/lib/utils'

interface ServiceCardProps {
  title: string
  description: string
  badge?: string
  onClick: () => void
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  badge,
  onClick,
}) => {
  return (
    <Card
      onClick={onClick}
      className={cn(
        'h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer relative overflow-hidden',
        'border border-primary-blue/20'
      )}
      sx={{
        backgroundColor: '#F3EFEA',
        borderRadius: 2,
      }}
    >
      {badge && (
        <Box
          className="absolute top-4 right-4 z-10"
          sx={{
            backgroundColor: '#dc2626',
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: 600,
            fontFamily: 'var(--font-montserrat)',
          }}
        >
          {badge}
        </Box>
      )}
      
      <CardContent className="p-6 pt-8">
        <Typography
          variant="h5"
          component="h3"
          className="font-heading font-semibold text-primary-brown mb-3"
          sx={{
            fontFamily: 'var(--font-montserrat)',
            color: '#8B6F4E',
            fontWeight: 600,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          className="text-primary-brown/80 mb-4"
          sx={{
            fontFamily: 'var(--font-poppins)',
            color: 'rgba(139, 111, 78, 0.8)',
          }}
        >
          {description}
        </Typography>
        <Typography
          variant="body2"
          className="text-primary-green font-medium mt-4"
          sx={{
            fontFamily: 'var(--font-poppins)',
            color: '#7BAE8C',
            fontWeight: 500,
          }}
        >
          Haz clic para conocer más de nuestros servicios →
        </Typography>
      </CardContent>
    </Card>
  )
}

export const ServicesMenu: React.FC = () => {
  const handleCanchaClick = () => {
    window.open('/cancha', '_blank', 'noopener,noreferrer')
  }

  const handleSalonClick = () => {
    window.open('/salon', '_blank', 'noopener,noreferrer')
  }

  const handleEstadiaClick = () => {
    window.open('/estadia', '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="servicios-menu" className="py-16 px-4 bg-primary-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-brown mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-primary-brown/80 max-w-2xl mx-auto">
            Disfruta de nuestras instalaciones y servicios diseñados para tu comodidad y entretenimiento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard
            title="Cancha de Fútbol"
            description="Cancha de fútbol de 7 vs 7, lista para disfrutar con tus amigos y familia."
            badge="Popular"
            onClick={handleCanchaClick}
          />
          <ServiceCard
            title="Salón de Eventos"
            description="Espacio amplio adecuado para fiestas y reuniones familiares."
            badge="Popular"
            onClick={handleSalonClick}
          />
          <ServiceCard
            title="Estadía"
            description="Disponibilidad de casa y apartamentos diseñados para que disfrutes de exclusividad y comodidad."
            badge="Ofertas disponibles"
            onClick={handleEstadiaClick}
          />
        </div>
      </div>
    </section>
  )
}
