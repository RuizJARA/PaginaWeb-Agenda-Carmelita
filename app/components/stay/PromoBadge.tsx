'use client'

import React from 'react'
import { Chip } from '@mui/material'
import { cn } from '@/app/lib/utils'

export type PromoBadgeVariant = 'discount' | 'offer' | 'scarcity'

export interface PromoBadgeProps {
  text: string
  variant?: PromoBadgeVariant
  className?: string
}

const variantStyles: Record<PromoBadgeVariant, string> = {
  discount: 'bg-red-500 text-white',
  offer: 'bg-primary-green text-white',
  scarcity: 'bg-orange-500 text-white',
}

export const PromoBadge: React.FC<PromoBadgeProps> = ({
  text,
  variant = 'offer',
  className,
}) => {
  return (
    <Chip
      label={text}
      className={cn(
        'font-semibold font-heading',
        variantStyles[variant],
        className
      )}
      sx={{
        fontFamily: 'var(--font-montserrat)',
        fontWeight: 600,
        fontSize: '0.875rem',
      }}
    />
  )
}
