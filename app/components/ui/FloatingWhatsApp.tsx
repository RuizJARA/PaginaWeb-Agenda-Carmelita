'use client'

import React, { useState, useEffect } from 'react'
import { WhatsApp } from '@mui/icons-material'
import { WHATSAPP_URL, WHATSAPP_MESSAGES } from '@/app/lib/constants'
import { cn } from '@/app/lib/utils'

export const FloatingWhatsApp: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show button after a short delay for animation
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleClick = () => {
    const message = encodeURIComponent(WHATSAPP_MESSAGES.generalInquiry)
    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        'fixed bottom-6 right-6 z-50',
        'bg-[#25D366] hover:bg-[#20BA5A] text-white',
        'rounded-full p-4 shadow-lg',
        'transition-all duration-300 ease-in-out',
        'hover:scale-110 active:scale-95',
        'focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      )}
      aria-label="Contactar por WhatsApp"
    >
      <WhatsApp sx={{ fontSize: 32 }} />
    </button>
  )
}
