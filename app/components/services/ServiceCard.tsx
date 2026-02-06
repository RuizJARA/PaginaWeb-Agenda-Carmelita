'use client'

import React from 'react'
import { Card, CardContent, Typography, Box } from '@mui/material'
import { cn } from '@/app/lib/utils'
import { IconMapper } from './IconMapper'

export interface ServiceCardProps {
  title: string
  description: string
  icon: string
  className?: string
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  className,
}) => {
  return (
    <Card
      className={cn(
        'h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2',
        'border border-primary-blue/20',
        className
      )}
      sx={{
        backgroundColor: '#F3EFEA',
        borderRadius: 2,
      }}
    >
      <CardContent className="p-6">
        <Box
          className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-primary-green/10"
          sx={{
            backgroundColor: 'rgba(123, 174, 140, 0.1)',
          }}
        >
          <IconMapper iconName={icon} className="text-primary-green text-4xl" />
        </Box>
        <Typography
          variant="h5"
          component="h3"
          className="font-heading font-semibold text-primary-brown mb-2"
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
          className="text-primary-brown/80"
          sx={{
            fontFamily: 'var(--font-poppins)',
            color: 'rgba(139, 111, 78, 0.8)',
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  )
}
