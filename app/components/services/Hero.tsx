'use client'

import React from 'react'
import Image from 'next/image'

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80"
          alt="Finca La Carmelita - Paisaje natural"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-primary-brown/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Finca La Carmelita
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-delay">
          Tranquilidad, naturaleza y descanso
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
          <button
            onClick={() => {
              const serviciosSection = document.getElementById('servicios-menu')
              serviciosSection?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-block px-8 py-4 bg-primary-green text-white font-heading font-semibold rounded-lg hover:bg-primary-green/90 transition-all duration-200 hover:scale-105 cursor-pointer"
            aria-label="Ver servicios"
          >
            Descubre nuestros servicios
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2" />
        </div>
      </div>
    </section>
  )
}
